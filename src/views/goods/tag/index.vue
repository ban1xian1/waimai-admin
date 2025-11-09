<template>
  <div>
    <el-card class="!border-none mb-4" shadow="never">
      <el-form class="mb-[-16px]" :model="queryParams" inline>
<!--        <el-form-item label="店铺名称" prop="title">-->
<!--          <el-input class="w-[200px]" v-model="queryParams.title" clearable placeholder="店铺名称" />-->
<!--        </el-form-item>-->

<!--        <el-form-item label="状态" prop="is_show">-->
<!--          <el-select class="w-[200px]" v-model="queryParams.status" clearable placeholder="请选择状态">-->
<!--            <el-option label="全部" value=""></el-option>-->
<!--            <el-option v-for="(item, index) in acstatus" :key="index" :label="item.name"-->
<!--                       :value="item.value" />-->
<!--          </el-select>-->
<!--        </el-form-item>-->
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
          <el-table-column prop="name" label="中文名称"  />
          <el-table-column prop="glb_name" label="名称"  />
          <el-table-column label="图片" width="150" show-tooltip-when-overflow>
            <template #default="{ row }">
              <img style="width: 60px;height: 60px;" :src="row.image">
            </template>
          </el-table-column>

          <el-table-column prop="create_time" label="创建时间" width="180" />
          <el-table-column prop="sort" label="排序" />
          <el-table-column label="状态" >
            <template #default="{row}">
              <el-switch
                  :model-value="switchStatus(row)"
                  @change="val => handleSwitchChange(val, row)"
                  class="ml-2"
                  disabled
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
                <el-button  link type="danger" @click="open(row)">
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
    <Edit ref="childRef"  @call-parent="handleCall" ></Edit>
  </div>
</template>

<style scoped lang="scss"></style>
<script setup lang="ts">
import {tagList,activityDel,activityqingkong} from '@/api/goods/'
import { usePaging } from '@/hooks/usePaging'
import { ref, reactive } from 'vue'
import  Edit from './edit.vue';
import {ElMessageBox } from 'element-plus'

const queryParams = reactive({
  status: '',
  title: '',
})
const acstatus=[{value:1, name:'启用'},{value: 2, name: '关闭'}]
// 分页相关
const { pager, getLists, resetParams, resetPage } = usePaging({
  fetchFun: tagList,
  params: queryParams
})
//添加修改功能
const childRef = ref();
const  handleAdd=()=>{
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
  return false;
  await activityDel({id:row.id,status:val==false?2:1})
  row.status=val==false?2:1;

}
const handleCall=()=>{
  getLists(); //子组件调用
}
onMounted(() => {
  getLists();
})

const open =  (row) => {
  return false;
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

</script>
