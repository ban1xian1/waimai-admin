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
          <el-table-column prop="cashout_atime" label="创建时间" />
          <el-table-column prop="cashout_money" label="提现金额"  />
          <el-table-column prop="moneylog_now" label="收款账户"  >

            <template #default="{row}">
              <div>
                银行:{{row.cashout_bankaddress}}
              </div>
              <div>
                姓名:{{row.cashout_banktname}}
              </div>
              <div>
                卡号:{{row.cashout_banknum}}
              </div>
              <div>
                电话:{{row.cashout_bankname}}
              </div>
            </template>
          </el-table-column>
          <el-table-column style="width: 300px!important;" prop="cashout_ptime" label="审核日期"  />

          <el-table-column prop="moneylog_now" label="状态"  >

            <template #default="{row}">
              {{getstatusCn(row.cashout_state)}}
            </template>
          </el-table-column>
          <el-table-column fixed="right" label="操作" min-width="120">
            <template #default="{row}">
              <div  v-if="row.cashout_state==0">
                <el-button  type="primary" @click="changStatusts(row.cashout_id,1)">
                  同意申请
                </el-button>
                <el-button   type="danger" @click="changStatusts(row.cashout_id,2)">
                  拒绝申请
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
import {cashoutLists,cashoutChangeStatus} from '@/api/goods/'
import { usePaging } from '@/hooks/usePaging'
import { ref, reactive } from 'vue'

const queryParams = reactive({

  user_name: '',

})
// 分页相关
const { pager, getLists, resetParams, resetPage } = usePaging({
  fetchFun: cashoutLists,
  params: queryParams
})
const getstatusCn=(status)=>{
  return status=='0'?'待审核':(status=='1'?'通过':'已拒绝');
}
const changStatusts = (id,type) => {
  console.log(id,type)
  ElMessageBox.confirm('确认修改订单？', '订单确认', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'info'
  }).then(() => {
    changStatusSend(id,type);
  }).catch(() => {
   // ElMessage.info('已取消删除')
  })
}
const changStatusSend= async (id,type)=>{
  await cashoutChangeStatus({id:id,type:type}).then((e)=>{
    ElMessage.success('修改成功');
    setTimeout(function (){
      getLists();
    },500)
  }).catch((e)=>{
  })
}
//获取商品列表和分类列表
getLists();

</script>
