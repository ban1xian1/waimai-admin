<template>
  <div>
    <el-card class="!border-none mb-4" shadow="never">
      <el-form class="mb-[-16px]" :model="queryParams" inline>
        <el-form-item label="会员账户" prop="user_name">
          <el-input class="w-[200px]" v-model="queryParams.user_name" clearable placeholder="会员账户" />
        </el-form-item>
        <el-form-item label="订单号" prop="refund_no">
          <el-input class="w-[250px]" type="number" v-model="queryParams.refund_no" clearable placeholder="订单号" />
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
          <el-table-column prop="create_time" width="200"   label="创建时间" />
          <el-table-column prop="refund_no"   width="200" label="订单号"  />
          <el-table-column prop="refund_amount"  label="退款金额"  />
          <el-table-column prop="moneylog_now" label="订单详情" width="500" hight="60" >
            <template #default="{row}">
              <div  v-for="(point, index) in row.order_info.item" style="display: flex;padding: 5px;text-align: center">
                <div>
                  <el-image style="width: 80px;height: 60px;"  :src="point.product_image"></el-image>
                </div>
                <div style="min-width: 100px;">
                  商品名称:<br>
                  {{point.product_name}}
                </div>
                <div>
                 商品金额:({{point.price}}+{{point.packing_fee}})*{{point.num}}
                  <br>
                  退款金额:({{point.refund_price}})
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="refund_status" label="退款状态"  >
            <template #default="{row}">
              {{getstatusCn(row.refund_status)}}
            </template>
          </el-table-column>
          <el-table-column width="200" prop="update_time" label="审核日期"  />
          <el-table-column prop="refund_reason" width="200" label="退款原因" show-tooltip-when-overflow />
          <el-table-column fixed="right" label="操作" min-width="250">
            <template #default="{row}">
              <div  v-if="row.refund_status==1">
                <el-button  type="primary" @click="changStatusts(row,2)">
                  同意退款
                </el-button>
                <el-button   type="danger" @click="changStatusts(row,3)">
                  拒绝退款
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
import {refundLists, refundChangeStatus} from '@/api/goods/'
import { usePaging } from '@/hooks/usePaging'
import { ref, reactive } from 'vue'

const queryParams = reactive({

  user_name: '',
  refund_no:'',
  refund_status:''

})
// 分页相关
const { pager, getLists, resetParams, resetPage } = usePaging({
  fetchFun: refundLists,
  params: queryParams
})
const getstatusCn=(status:any)=>{
  if(status==1){
    return '待处理';
  }
  if(status==2){
    return '已同意';
  }
  if(status==3){
    return '已拒绝';
  }
  if(status==4){
    return '取消';
  }
}
const changStatusts = (row,type) => {
  let ts=type==2?'确认同意退款?':'确认拒绝退款?';
  ElMessageBox.confirm(ts, '修改确认', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'info'
  }).then(() => {
    changStatusSend(row,type);
  }).catch(() => {
    // ElMessage.info('已取消删除')
  })
}
const changStatusSend= async (row,type)=>{
  await refundChangeStatus({id:row.id,type:type,refund_no:row.refund_no}).then((e)=>{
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
