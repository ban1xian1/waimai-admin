<template>
  <div>
    <el-card class="!border-none mb-4" shadow="never">
      <el-form class="mb-[-16px]" :model="queryParams" inline>
        <el-form-item label="会员账户" prop="user_name">
          <el-input class="w-[200px]" v-model="queryParams.user_name" clearable placeholder="会员账户" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="resetPage">查询</el-button>
          <el-button @click="resetParams">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    <el-card class="!border-none" v-loading="pager.loading" shadow="never">
      <div class="mt-4">
        <el-table :data="pager.lists"  style="text-align: center">
          <el-table-column prop="user_name" label="会员账户"  />
          <el-table-column prop="moneylog_type" label="交易类型"  />
          <el-table-column prop="moneylog_in" label="增加金额 " />
          <el-table-column prop="moneylog_out" label="减少金额"  />
          <el-table-column prop="moneylog_now" label="当前余额"  />
          <el-table-column width="200" prop="moneylog_atime" label="创建时间"  />
          <el-table-column prop="moneylog_text" label="备注" />
          <el-table-column prop="recharge_type" label="充值类型" />
          <el-table-column fixed="right" label="操作" min-width="120">
            <template #default="{row}">
              <div>
                <el-button v-if="1==2"  link type="danger" @click="open(row)">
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

  </div>



</template>

<style scoped lang="scss"></style>
<script setup lang="ts">
import {moneyLogLists} from '@/api/goods/'
import { usePaging } from '@/hooks/usePaging'
import { ref, reactive } from 'vue'

const queryParams = reactive({

  user_name: '',

})
// 分页相关
const { pager, getLists, resetParams, resetPage } = usePaging({
  fetchFun: moneyLogLists,
  params: queryParams
})



//获取商品列表和分类列表




getLists();

</script>
