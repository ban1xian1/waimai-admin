

<template>
  <el-dialog
      v-model="dialogVisible"
      :title="tsTitle"
      :width="800"
      :before-close="handleClose"
  >
    <div class="xl:flex">
      <el-form ref="formRef" :model="formData" label-width="auto"  label-position="left">
        <el-form-item label="店铺名称" prop="name">
          <el-input v-model="formData.name"></el-input>
        </el-form-item>
        <el-form-item label="店铺图片(1*1)" prop="image">
          <material-picker v-model="formData.image" />
        </el-form-item>
        <el-form-item label="店铺页面顶部推广图(3:1)" prop="tg_image">
          <material-picker v-model="formData.tg_image" />
        </el-form-item>
        <el-form-item label="评分" prop="score">
          <el-input v-model="formData.score"></el-input>
        </el-form-item>
        <el-form-item label="月销" prop="monthly_sales">
          <el-input v-model="formData.monthly_sales"></el-input>
        </el-form-item>
        <el-form-item label="人均" prop="avg_cost">
          <el-input v-model="formData.avg_cost"></el-input>
        </el-form-item>
        <el-form-item label="基础打包费用" prop="base_package_fee">
          <el-input v-model="formData.base_package_fee"></el-input>
        </el-form-item>
        <el-form-item label="电话" prop="phone">
          <el-input v-model="formData.phone"></el-input>
        </el-form-item>
        <el-form-item label="地址" prop="address">
          <el-input v-model="formData.address"></el-input>
        </el-form-item>
        <el-form-item label="起送费" prop="min_order_amount">
          <el-input v-model="formData.min_order_amount"></el-input>
        </el-form-item>
        <el-form-item label="预估到达时间" prop="delivery_time">
          <el-input v-model="formData.delivery_time"></el-input>
        </el-form-item>
        <el-form-item label="配送费" prop="delivery_fee">
          <el-input v-model="formData.delivery_fee"></el-input>
        </el-form-item>
        <el-form-item label="是否首页显示" prop="is_recommend">
          <el-radio-group v-model="formData.is_recommend">
            <el-radio :label="1">显示</el-radio>
            <el-radio :label="2">不显示</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="标签" prop="tags">
          <el-select
              v-model="formData.tags"
              class="flex-1"
              multiple
              placeholder="请选择标签"
              clearable
          >
            <el-option
                v-for="(item, index) in taglistvalue"
                :key="item.id"
                :label="item.name"
                :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="formData.status">
            <el-radio :label="1">显示</el-radio>
            <el-radio :label="2">隐藏</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="活动描述" prop="description">
          <el-input v-model="formData.description"></el-input>
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogVisible = false">关闭</el-button>
        <el-button type="primary" @click="activitySend">
          提交
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style scoped lang="scss" >

</style>
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import {ref,reactive} from 'vue';
const dialogVisible=ref(false);
const formRef=ref();
import {shopChange,shopAdd} from '@/api/goods/'
const emit = defineEmits(['call-parent'])
const props = defineProps({
  taglistvalue: {
    type: [Array,Object],
    default: () => []
  }
})
console.log(props);
const formData = reactive({
  id: 0,
  name: '',
  image: '',
  score:0,
  monthly_sales:0,
  avg_cost:50,
  base_package_fee:50,
  status: 1,
  phone:'',
  address:'',
  min_order_amount:10,
  delivery_time:30,
  tags:[],
  is_recommend:1,
  description: '',
  delivery_fee:0,
  tg_image:'',
})
const tsTitle=ref('');
const handleClose=()=>{
  dialogVisible.value=false;
}
const add=()=>{
  console.log(props);
  tsTitle.value='添加店铺';
  formData.id=0;
  formData.name='';
  formData.image='';
  formData.score=0;
  formData.monthly_sales=1000;
  formData.avg_cost=500;
  formData.base_package_fee=50;
  formData.phone='';
  formData.address='';
  formData.min_order_amount=10;
  formData.delivery_time=30;
  formData.tags=[];
  formData.is_recommend=2;
  formData.description=' ';
  formData.tg_image='';
  dialogVisible.value=true;
}
const edit=(item)=>{
  Object.assign(formData, item)
  console.log(formData);
  tsTitle.value='修改店铺';
  dialogVisible.value=true;
}
defineExpose({
  add,
  edit

})
const activitySend= async ()=>{

  formData.id==0?await shopAdd(formData):await shopChange(formData)
  dialogVisible.value=false;
  emit('call-parent');
}

</script>