<template>
  <div>
    <el-card class="!border-none mb-4" shadow="never">
      <el-form class="mb-[-16px]" :model="queryParams" inline>
        <el-form-item label="店铺名称" prop="name">
          <el-input class="w-[200px]" v-model="queryParams.name" clearable placeholder="店铺名称" />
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
          <el-table-column prop="name" label="名称"  />
          <el-table-column label="店铺logo" width="60" hight="60" show-tooltip-when-overflow>
            <template #default="{ row }">
              <img :src="row.image">
            </template>
          </el-table-column>
          <el-table-column label="店铺推广图" hight="60" show-tooltip-when-overflow>
            <template #default="{ row }">
              <img :src="row.tg_image">
            </template>
          </el-table-column>
          <el-table-column prop="score" label="评分"  />
          <el-table-column prop="monthly_sales" label="月销"  />
          <el-table-column prop="avg_cost" label="人均" />
          <el-table-column prop="base_package_fee" label="基础打包费" />
          <el-table-column prop="phone" label="电话" />
          <el-table-column prop="address" label="地址" />
          <el-table-column prop="min_order_amount" label="起送费" />
          <el-table-column prop="delivery_time" label="预估到达时间" />
          <el-table-column prop="delivery_fee" label="配送费用" />
          <el-table-column prop="is_recommend" label="是否首页显示" >
            <template #default="{ row }">
              {{row.is_recommend==1?'是':'否'}}
            </template>
          </el-table-column>
          <el-table-column prop="min_order_amount" label="起送费" />
          <el-table-column label="状态" >
            <template #default="{row}">
              <el-switch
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
    <Edit v-if="taglistvalue && taglistvalue.length" ref="childRef"  :taglistvalue="taglistvalue" @call-parent="handleCall" ></Edit>
  </div>
</template>

<style scoped lang="scss"></style>
<script setup lang="ts">
import {shopLists,activityDel,activityqingkong,tagList} from '@/api/goods/'
import { usePaging } from '@/hooks/usePaging'
import { ref, reactive } from 'vue'
import  Edit from './edit.vue';
import {ElMessageBox } from 'element-plus'

const queryParams = reactive({
  status: '',
  name: '',
})
const acstatus=[{value:1, name:'启用'},{value: 2, name: '关闭'}]
// 分页相关
const { pager, getLists, resetParams, resetPage } = usePaging({
  fetchFun: shopLists,
  params: queryParams
})
const taglistvalue=reactive([]);
//添加修改功能
const childRef = ref();
const  handleAdd=()=>{
  alert('请联系技术添加');
  return false;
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


onMounted(() => {
  tagList({}).then(result => {
    Object.assign(taglistvalue,result.lists)
    console.log(taglistvalue);
  });

})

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
