<template>
  <div>
    <el-card class="!border-none mb-4" shadow="never">
      <el-form class="mb-[-16px]" :model="queryParams" inline>
        <el-form-item label="会员账户" prop="name">
          <el-input class="w-[200px]" v-model="queryParams.name" clearable placeholder="会员账户" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="resetPage">查询</el-button>
          <el-button @click="resetParams">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    <el-card class="!border-none" v-loading="pager.loading" shadow="never">
      <el-button v-perms="['vote.activity/add']" type="primary" @click="handleAdd" v-if="1==2">
        <template #icon>
          <icon name="el-icon-Plus" />
        </template>
        新增
      </el-button>
      <div class="mt-4">
        <el-table :data="pager.lists"  style="text-align: center">
          <el-table-column prop="user_name" label="会员账户"  />
          <el-table-column prop="user_phone" label="电话" />
          <el-table-column prop="user_tname" label="姓名"  />
          <el-table-column prop="address_text" label="地址"  />
          <el-table-column style="width: 300px!important;" prop="address_atime" label="创建时间"  />
        </el-table>
      </div>
      <div class="flex mt-4 justify-end">
        <pagination v-model="pager" @change="getLists" />
      </div>
    </el-card>

  </div>

  <el-dialog v-model="shochangejf" title="修改积分">
    <el-form>
      <el-form-item label="积分">
        <el-input v-model="jfValue.num" placeholder="请输入修改积分+添加-减少"> </el-input>
      </el-form-item>
      <el-form-item  label="备注">
        <el-input v-model="jfValue.remark"></el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="shochangejf = false">取消</el-button>
      <el-button type="primary" @click="jfchange()" >确定</el-button>
    </template>
  </el-dialog>
  <DialogForm ref="dialogRef" />
</template>

<style scoped lang="scss"></style>
<script setup lang="ts">
import {userAddressLists,userAgengtChange,activityqingkong,shopShopCategory,userCahengFiled} from '@/api/goods/'
import { usePaging } from '@/hooks/usePaging'
import { ref, reactive } from 'vue'
import  Edit from './edit.vue';
import {ElMessageBox } from 'element-plus'
import {changePwd} from "@/api/consumer";

const queryParams = reactive({
  status: '',
  name: '',
  categories_id:'',
  shop_id:'',
})
const acstatus=[{value:1, name:'启用'},{value: 2, name: '关闭'}]
// 分页相关
const { pager, getLists, resetParams, resetPage } = usePaging({
  fetchFun: userAddressLists,
  params: queryParams
})
const taglistvalue=reactive([]);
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
  return row.agent==1;
}
const handleSwitchChange= async (val, row)=>{
  await userAgengtChange({id:row.user_id,agent:row.agent==0?1:0})
  row.agent=row.agent==0?1:0;
}
const handleCall=()=>{
  getLists(); //子组件调用
}
const shop_list=ref([]);
const type_list=ref([]);
const all_type=ref([]);
//获取商品列表和分类列表
onMounted(() => {
  shopShopCategory({}).then(result => {
    shop_list.value=result.shop;
    type_list.value=result.shop_categories;
    all_type.value=result.shop_categories;
  });
})
const jfValue=reactive({
  id:0,
  num:'',
  remark:'',
});
const shochangejf=ref(false);
const  changejf=(row)=>{
  jfValue.user_id=row.user_id;
  jfValue.num='';
  jfValue.remark='';
  shochangejf.value=true;
}
const jfchange= async ()=>{

  console.log(jfValue);
  await userCahengFiled({id:jfValue.user_id,type:4,value:jfValue.num,remark:jfValue.remark}).then(function (e){
    shochangejf.value=false;
    getLists();
  }).catch(function (e){
    console.log(e);
  })


}
const dialogRef = ref();
const change=async  (row,type)=>{
  let title='修改密码';
  let hd='请输入密码';
  let zz=/^[a-zA-Z]{1}[0-9a-zA-Z]{5,19}$/
  let ts='请输入字母开头6-20位密码';
  if(type==1){
    title='修改密码';
  }
  if(type==2){
    title='修改支付密码';
    hd='请输入支付密码';
    zz=/^[0-9]{6}$/;
    ts='请输入6位数字密码';
  }
  if(type==3){
    title='修改余额';
    hd='请输入修改余额+添加-减少';
    zz=/^[+-]{1}[0-9]{0,10}$/;
    ts='请输入添加和减少金额';
  }
  if(type==4){
    title='修改积分';
    hd='请输入修改积分+添加-减少';
    zz=/^[+-]{1}[0-9]{0,10}$/;
    ts='请输入添加和减少积分';
  }
  if(type==4){
    changejf();
    return false;
  };
  ElMessageBox.prompt(ts, title, {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputPlaceholder: hd,
    inputPattern: zz,      // 可选：校验规则
    inputErrorMessage: '其输入正确格式'
  }).then( async ({ value }) => {
    await userCahengFiled({id:row.user_id,type:type,value:value})
    return true;
  }).catch((e) => {
    console.log(e);
    if(e=='cancel'){
      return;
    }
  })
}
const open =  (row) => {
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
getLists();

</script>
