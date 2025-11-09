<template>
  <div>
    <el-card class="!border-none mb-4" shadow="never" v-if="1==2">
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
<!--      <el-button v-perms="['item.item/add']" type="primary" @click="handleAdd">
        <template #icon>
          <icon name="el-icon-Plus" />
        </template>
        新增
      </el-button>-->
      <div class="mt-4">
        <el-table :data="pager.lists"  >
          <el-table-column prop="activity_title" label="赛事名称"  />
          <el-table-column prop="user_name" label="选手名称"  />
          <el-table-column prop="create_time" label="创建时间" width="180" />
          <el-table-column prop="ip" label="IP"  />
        </el-table>
      </div>
      <div class="flex mt-4 justify-end">
        <pagination v-model="pager" @change="getLists" />
      </div>
    </el-card>
  </div>
</template>

<style scoped lang="scss"></style>
<script setup lang="ts">
import { activityLogLists} from '@/api/vote'
import { usePaging } from '@/hooks/usePaging'
import { ref, reactive } from 'vue'

// 分页相关
const { pager, getLists, resetParams, resetPage } = usePaging({
  fetchFun: activityLogLists,
  params: {}
})
onMounted(() => {
  getLists();


})

</script>
