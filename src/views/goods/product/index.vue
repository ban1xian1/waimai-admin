<template>
  <div>
    <el-card class="!border-none mb-4" shadow="never">
      <el-form class="mb-[-16px]" :model="queryParams" inline>
        <el-form-item label="商品名称" prop="name">
          <el-input class="w-[200px]" v-model="queryParams.name" clearable placeholder="商品名称" />
        </el-form-item>
        <el-form-item label="店铺" prop="tags">
          <el-select
              v-model="queryParams.shop_id"
              class="flex-1"
              placeholder="请选择店铺"
              clearable
              @change="changShop"
          >
            <el-option
                v-for="(item, index) in shop_list"
                :key="item.id"
                :label="item.name"
                :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="分类" prop="tags">
          <el-select
              v-model="queryParams.categories_id"
              class="flex-1"
              placeholder="请选择分类"
              clearable
          >
            <el-option
                v-for="(item, index) in type_list"
                :key="item.id"
                :label="item.name+item.c_name+ item.shop_name"
                :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="状态" prop="is_show">
          <el-select class="w-[200px]" v-model="queryParams.status" clearable placeholder="请选择状态">
            <el-option label="全部" value=""></el-option>
            <el-option v-for="(item, index) in acstatus" :key="index" :label="item.name"
                       :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="resetPage">查询</el-button>
          <el-button @click="resetParams">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    <el-card class="!border-none" v-loading="pager.loading" shadow="never">
      <el-button v-perms="['vote.activity/add']" type="primary" @click="handleAdd">
        <template #icon>
          <icon name="el-icon-Plus" />
        </template>
        新增
      </el-button>
      <div class="mt-4">
        <el-table :data="pager.lists"  style="text-align: center">
          <el-table-column prop="shop_name" label="店铺名称"  />
          <el-table-column prop="category_name" min-width="180" label="分类名称"  />
          <el-table-column prop="name" min-width="180" label="商品名称"  />
          <el-table-column label="图片" width="60" hight="60" show-tooltip-when-overflow>
            <template #default="{ row }">
              <img :src="row.image">
            </template>
          </el-table-column>
          <el-table-column prop="monthly_sales" label="月销"  />
          <el-table-column prop="inventory" label="库存" />
          <el-table-column prop="price" label="价格/标记价格/回收价格" >
            <template #default="{ row }">
              {{row.price}} <br/>
              {{row.real_price}}<br/>
              {{row.recycling_price}}
            </template>
          </el-table-column>
          <el-table-column prop="sales_num" label="销量" />
          <el-table-column label="是否热门" >
            <template #default="{ row }">
              {{row.is_hot==1?'是':'否'}}
            </template>
          </el-table-column>
          <el-table-column  label="是否推荐" >
            <template #default="{ row }">
              {{row.is_tuijian==1?'是':'否'}}
            </template>
          </el-table-column>
          <el-table-column label="状态" >
            <template #default="{row}">
              <el-switch
                  :disabled="true"
                  :model-value="switchStatus(row)"
                  @change="val => handleSwitchChange(val, row)"
                  class="ml-2"
              />
            </template>
          </el-table-column>
          <el-table-column fixed="right" label="操作" min-width="120">
            <template #default="{row}">
              <div  v-perms="['vote.activity/edit']">
                <el-button link type="primary" @click="handleEdit(row)">
                  编辑
                </el-button>
              </div>
              <div>
                <el-button  v-if="1==2" link type="danger" @click="open(row)">
                  删除
                </el-button>
              </div>
            </template>
          </el-table-column>

        </el-table>
      </div>
      <div class="flex mt-4 justify-end">
        <pagination v-model="pager" @change="getLists" />
      </div>
    </el-card>
    <Edit v-if="shop_list && shop_list.length" ref="childRef"  :tag_list="tag_list"  :shop_list="shop_list" :type_list="type_list" @call-parent="handleCall" ></Edit>
  </div>
</template>

<style scoped lang="scss"></style>
<script setup lang="ts">
import {productList, activityDel, activityqingkong, shopShopCategory, productTagLists} from '@/api/goods/'
import { usePaging } from '@/hooks/usePaging'
import { ref, reactive } from 'vue'
import  Edit from './edit.vue';
import {ElMessageBox } from 'element-plus'

const queryParams = reactive({
  status: '',
  name: '',
  categories_id:'',
  shop_id:'',
})
const acstatus=[{value:1, name:'启用'},{value: 2, name: '关闭'}]
// 分页相关
const { pager, getLists, resetParams, resetPage } = usePaging({
  fetchFun: productList,
  params: queryParams
})
const tag_list=reactive([]);
//添加修改功能
const childRef = ref();
const  handleAdd=()=>{

  if (childRef.value) {
    childRef.value.add()
  }
}
const handleEdit=(item)=>{
  if (childRef.value) {
    childRef.value.edit(item)
  }
}
const switchStatus=(row)=>{
  return row.status==1;
}
const handleSwitchChange= async (val, row)=>{
  await activityDel({id:row.id,status:val==false?2:1})
  row.status=val==false?2:1;

}
const handleCall=()=>{
  getLists(); //子组件调用
}
const shop_list=ref([]);
const type_list=ref([]);
const all_type=ref([]);
//获取商品列表和分类列表
onMounted(() => {
  shopShopCategory({}).then(result => {
    if(result.shop.length>0&&result.shop_categories.length>0){
      for (let j=0;j<result.shop_categories.length;j++){
        result.shop_categories[j].shop_name='未知店铺';
        for (let i=0;i<result.shop.length;i++){
            if(result.shop[i].id==result.shop_categories[j].shop_id){
              result.shop_categories[j].shop_name=result.shop[i].name;
            }
        }
        }

      }

    shop_list.value=result.shop;
    type_list.value=result.shop_categories;
    all_type.value=result.shop_categories;

  });
  productTagLists({page_size:5000}).then(result => {
    console.log(result.lists)
    Object.assign(tag_list,result.lists)
  });

})
const changShop=(a)=>{
  if(a==''){
    type_list.value=all_type.value;
    return;
  }
  let chenk=[];
  all_type.value.forEach((item, index) => {
      if(item.shop_id==a){
        chenk.push(item)
      }
  })
  type_list.value=chenk

}

const open =  (row) => {
  ElMessageBox.alert('确认删除该活动，清空该活动选手数据', '删除', {
    // if you want to disable its autofocus
    // autofocus: false,
    confirmButtonText: 'OK',
    showCancelButton:true,
    callback:async (type) => {
      if(type=='confirm'){
        await activityqingkong({id:row.id})
        getLists();
      }
    },
  })
}
getLists();

</script>
