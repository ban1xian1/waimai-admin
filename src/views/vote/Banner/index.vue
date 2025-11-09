<style scoped>

</style>
<template>
<div>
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
          <el-table-column label="会员介绍" prop="content" width="180" show-tooltip-when-overflow >
          </el-table-column>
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
              <el-button type="primary" @click="handleEdit(row)">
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
</div>
</template>


<script setup>   
import { ref,reactive } from 'vue';

</script>