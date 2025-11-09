<template>
  <div>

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
          <el-table-column prop="prize_name" label="奖品名称"  />
          <el-table-column fixed="right" label="操作" min-width="120">
            <template #default="{row}">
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
import {voteVirtualList, activityDel, voteVirtualDel} from '@/api/vote'
import { usePaging } from '@/hooks/usePaging'
import { ref, reactive } from 'vue'
import  Edit from './edit.vue';
import {ElMessageBox } from 'element-plus'

const queryParams = reactive({
})

// 分页相关
const { pager, getLists, resetParams, resetPage } = usePaging({
  fetchFun: voteVirtualList,
  params: queryParams
})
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
onMounted(() => {
  getLists();
})


const open =  (row) => {
  ElMessageBox.alert('确认删除？', '删除', {
    // if you want to disable its autofocus
    // autofocus: false,
    confirmButtonText: 'OK',
    showCancelButton:true,
    callback:async (type) => {
      if(type=='confirm'){
        await voteVirtualDel({id:row.id})
        getLists();
      }
    },
  })
}

</script>
