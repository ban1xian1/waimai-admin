<template>
  <div>
    <el-card class="!border-none mb-4" shadow="never">
      <el-form class="mb-[-16px]" :model="queryParams" inline>
        <el-form-item label="选手名称" prop="title">
          <el-input class="w-[200px]" v-model="queryParams.name" clearable placeholder="请输入选手名称" />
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
      <el-button v-perms="['item.item/add']" type="primary" @click="handleAdd">
        <template #icon>
          <icon name="el-icon-Plus" />
        </template>
        新增
      </el-button>
      <div class="mt-4">
        <el-table :data="pager.lists"  >
          <el-table-column prop="activity_title" label="赛事名称"  />
          <el-table-column prop="name" label="选手名称"  />
          <el-table-column label="图片" width="150" show-tooltip-when-overflow>
            <template #default="{ row }">
              <img :src="row.image">
            </template>
          </el-table-column>
          <el-table-column label="选手介绍" prop="content" width="180" show-tooltip-when-overflow >
          </el-table-column>
          <el-table-column prop="sort" label="排序"  />
          <el-table-column prop="create_time" label="创建时间" width="180" />
          <el-table-column prop="real_number" label="真实投票数量"  />
          <el-table-column prop="virtual_number" label="虚拟投票数量"/>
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
              <el-button link type="primary" @click="handleEdit(row)">
                编辑
              </el-button>
            </template>
          </el-table-column>

        </el-table>
      </div>
      <div class="flex mt-4 justify-end">
        <pagination v-model="pager" @change="getLists" />
      </div>
    </el-card>
    <Edit ref="childRef"  :activitylist="activitylist" @call-parent="handleCall" ></Edit>
  </div>
</template>

<style scoped lang="scss"></style>
<script setup lang="ts">
import {activityUserLists, activityUserDel, activityLists} from '@/api/vote'
import { usePaging } from '@/hooks/usePaging'
import { ref, reactive } from 'vue'
import  Edit from './edit.vue';
const queryParams = reactive({
  status: '',
  name: '',
})
const acstatus=[{value:1, name:'启用'},{value: 2, name: '隐藏'}]
// 分页相关
const { pager, getLists, resetParams, resetPage } = usePaging({
  fetchFun: activityUserLists,
  params: queryParams
})
//传参给子组件
const activitylist=reactive([]);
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
  await activityUserDel({id:row.id,status:val==false?2:1})
  row.status=val==false?2:1;
}
const handleCall=()=>{
  getLists(); //子组件调用
}
const getactivityLists=async ()=>{
  await   activityLists({
    status: '',
    title: '',
    page_size:500
  }).then((data) => {
    Object.assign(activitylist,data.lists)
  }).catch((error) => {
    console.log(error)
  })
}
onMounted(() => {
  getLists();
  getactivityLists();

})

</script>
