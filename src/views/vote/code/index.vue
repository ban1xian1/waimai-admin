<template>
  <div>
    <el-card class="!border-none mb-4" shadow="never">
      <el-form class="mb-[-16px]" :model="queryParams" inline>
        <el-form-item label="邀请码" prop="token">
          <el-input class="w-[200px]" v-model="queryParams.token" clearable placeholder="请输入邀请码" />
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
          <el-table-column prop="token" label="邀请码"  />
          <el-table-column prop="prize_name" label="奖品名称" width="180" />
          <el-table-column prop="create_time" label="创建时间"  />
          <el-table-column prop="status_name" label="状态"  />
          <el-table-column prop="update_time" label="领取时间" />
          <el-table-column fixed="right" label="操作" min-width="120">
            <template #default="{row}">
<!--              <div  v-perms="['vote.activity/edit']">
                <el-button link type="primary" @click="handleEdit(row)">
                  编辑
                </el-button>
              </div>-->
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
    <Edit ref="childRef"  :votePrizeListvalue="votePrizeListvalue"  @call-parent="handleCall" ></Edit>
  </div>
</template>

<style scoped lang="scss"></style>
<script setup lang="ts">
import {voteLnvitationCodeList, voteLnvitationCodeDel, votePrizeList} from '@/api/vote'
import { usePaging } from '@/hooks/usePaging'
import { ref, reactive } from 'vue'
import  Edit from './edit.vue';
import {ElMessageBox } from 'element-plus'


//传参给子组件
const votePrizeListvalue=reactive([]);
const queryParams = reactive({
  status: '',
  token: '',
})
const acstatus=[{value:1, name:'未使用'},{value: 2, name: '已使用'}]
// 分页相关
const { pager, getLists, resetParams, resetPage } = usePaging({
  fetchFun: voteLnvitationCodeList,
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

const handleCall=()=>{
  getLists(); //子组件调用
}
onMounted(() => {
  getLists();
  getvotePrizeList();
})
//获取奖品列表
const getvotePrizeList=async ()=>{
  await   votePrizeList({
    status: 1,
    title: '',
    page_size:500
  }).then((data:any) => {
    Object.assign(votePrizeListvalue,data.lists)
  }).catch((error:any) => {
    console.log(error)
  })
}

const open =  (row:any) => {
  ElMessageBox.alert('确认删除?', '删除', {
    // if you want to disable its autofocus
    // autofocus: false,
    confirmButtonText: 'OK',
    showCancelButton:true,
    callback:async (type:any) => {
      if(type=='confirm'){
        await voteLnvitationCodeDel({id:row.id})
        getLists();
      }
    },
  })
}


</script>
