<template>
  <div>
    <el-card class="!border-none mb-4" shadow="never">
      <el-form class="mb-[-16px]" :model="queryParams" inline>
        <el-form-item label="会员账户" prop="user_name">
          <el-input class="w-[200px]" v-model="queryParams.user_name" clearable placeholder="会员账户" />
        </el-form-item>
        <el-form-item label="订单号" prop="refund_no">
          <el-input class="w-[250px]" type="number" v-model="queryParams.order_no" clearable placeholder="订单号" />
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
          <el-table-column   align="center" prop="user_name" label="会员账户"  />
          <el-table-column   align="center" prop="create_time" width="200"   label="创建时间" />
          <el-table-column   align="center" prop="order_no"   width="200" label="订单号"  />
          <el-table-column  align="center" prop="pay_amount" width="100"  label="商品总金额"  />
          <el-table-column  align="center" prop="moneylog_now" label="订单详情" width="500" hight="60" >
            <template #default="{row}">
              <div  style="display: flex;width: 100%;margin: 0 auto;align-content: flex-end;justify-content: center;">
                <el-button  type="success" @click="showDe(row.id)">
                  {{show_id==row.id?'隐藏详情':'展示详情'}}
                </el-button>
              </div>
              <div  v-if="show_id==row.id" v-for="(point, index) in row.item" style="display: flex;padding: 5px;text-align: center;justify-content: center;">
                <div>
                  <el-image style="width: 80px;height: 60px;"  :src="point.image"></el-image>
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
          <el-table-column    align="center"  label="店铺" width="200">
            <template #default="{row}">
              名称： {{row.shop_info.name}}<br>
              打包费用： {{row.packing_fee}} <br>
              配送费用： {{row.delivery_fee}}
            </template>
          </el-table-column>
          <el-table-column   align="center" prop="refund_status" label="订单状态"  >
            <template #default="{row}">
              {{getOrderStatusCn(row.order_status)}}
            </template>
          </el-table-column>
          <el-table-column   align="center" width="200" prop="update_time" label="最后修改时间"  />
          <el-table-column   align="center" fixed="right" label="操作" min-width="150">
            <template #default="{row}">
              <div style="display: flex;" v-if="row.order_status!=6&&row.order_status!=7">
                <el-button v-if="row.order_status==2" type="primary" @click="changStatusts(row)">
                  点击接单
                </el-button>
                <el-button v-if="row.order_status==3" type="primary" @click="changStatusts(row,)">
                  点击配送
                </el-button>
                <el-button v-if="row.order_status==4" type="primary" @click="changStatusts(row)">
                  点击已送达
                </el-button>
                <el-button v-if="row.order_status==5" type="primary" @click="changStatusts(row)">
                  点击已完成
                </el-button>
                <el-button v-if="row.order_status==1"  type="danger" @click="changStatusts(row)">
                  取消订单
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
import {orderChangeStatus, orderLists, refundChangeStatus} from '@/api/goods/'
import { usePaging } from '@/hooks/usePaging'
import { ref, reactive } from 'vue'

const queryParams = reactive({

  user_name: '',
  order_no:'',


})
const  show_id=ref(0);
// 分页相关
const { pager, getLists, resetParams, resetPage } = usePaging({
  fetchFun: orderLists,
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
const getOrderStatusCn=(status:any)=>{
  if(status==1){
    return '待支付';
  }
  if(status==2){
    return '待接单';
  }
  if(status==3){
    return '已接单';
  }
  if(status==4){
    return '配送中';
  }
  if(status==5){
    return '已送达';
  }
  if(status==6){
    return '已完成';
  }
  if(status==7){
    return '已取消';
  }

}
const showDe=(id)=>{
  show_id.value=show_id.value==id?0:id;
}
const changStatusts = (row) => {

  ElMessageBox.confirm('确认修改订单状态？', '修改确认', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'info'
  }).then(() => {
    changStatusSend(row);
  }).catch(() => {
    // ElMessage.info('已取消删除')
  })
}
const changStatusSend= async (row)=>{
  await orderChangeStatus({id:row.id,order_status:row.order_status}).then((e)=>{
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
