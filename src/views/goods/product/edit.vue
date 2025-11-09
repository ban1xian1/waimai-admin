

<template>
  <el-dialog
      v-model="dialogVisible"
      :title="tsTitle"
      :width="800"
      :before-close="handleClose"
  >
    <div class="xl:flex">
      <el-form ref="formRef" :model="formData" label-width="auto"  label-position="left">
        <el-form-item label="店铺" prop="shop_id">
          <el-select
              v-model="formData.shop_id"
              class="flex-1"
              placeholder="请选择店铺"
              :disabled="isChange === true"
              @change="changShop"
              clearable
          >
            <el-option
                v-for="(item, index) in shop_list"
                :key="item.id"
                :label="item.name"

                :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="分类" prop="categories_id">
          <el-select
              v-model="formData.categories_id"
              class="flex-1"
              placeholder="请选择分类"
              multiple
              clearable
          >
            <el-option
                v-for="(item, index) in check_shop_type"
                :key="item.id"
                :label="item.name+item.c_name"
                :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="商品名称" prop="name">
          <el-input v-model="formData.name"></el-input>
        </el-form-item>
        <el-form-item label="图片(4:3)"  prop="image">
          <material-picker v-model="formData.image"  />
        </el-form-item>
        <el-form-item label="评分" prop="score">
          <el-input v-model="formData.score"></el-input>
        </el-form-item>
        <el-form-item label="月销" prop="monthly_sales">
          <el-input v-model="formData.monthly_sales"></el-input>
        </el-form-item>
        <el-form-item label="打包费" prop="package_fee">
          <el-input v-model="formData.package_fee"></el-input>
        </el-form-item>
        <el-form-item label="库存" prop="inventory">
          <el-input v-model="formData.inventory"></el-input>
        </el-form-item>
        <el-form-item label="价格" prop="price">
          <el-input v-model="formData.price"></el-input>
        </el-form-item>
        <el-form-item label="成交价格" prop="real_price">
          <el-input v-model="formData.real_price"></el-input>
        </el-form-item>
        <el-form-item label="回收价格" prop="recycling_price">
          <el-input v-model="formData.recycling_price"></el-input>
        </el-form-item>
        <el-form-item label="销售数量"  prop="sales_num">
          <el-input type="number" v-model="formData.sales_num"></el-input>
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input v-model="formData.sort"></el-input>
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
                v-for="(item, index) in tag_list"
                :key="item.id"
                :label="item.cn_name"
                :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="是否热门" prop="is_hot">
          <el-radio-group v-model="formData.is_hot">
            <el-radio :label="1">显示</el-radio>
            <el-radio :label="2">不显示</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="是否推荐" prop="is_tuijian">
          <el-radio-group v-model="formData.is_tuijian">
            <el-radio :label="1">显示</el-radio>
            <el-radio :label="2">不显示</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="formData.status">
            <el-radio :label="1">显示</el-radio>
            <el-radio :label="2">隐藏</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="详情页轮播图(1:1)"  prop="bannersshow">
          <material-picker ref="pickerRef"  v-model="formData.bannersshow"  @change="handleChange" />
        </el-form-item>
        <el-form-item label="已选择图片" prop="status">
          <div v-for="(img, index) in formData.banners" class="img-box" :key="index">
            <img :src="img"  />
            <el-icon class="delete-icon" @click="removeImg(index)">
              <Close />
            </el-icon>
          </div>
        </el-form-item>
        <el-form-item label="简要描述" prop="jy_describe">
          <el-input v-model="formData.jy_describe"></el-input>
        </el-form-item>
        <el-form-item label="描述" prop="describe">
          <editor class="flex-1" v-model="formData.describe" :height="500" :width="375" />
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
import { Close } from '@element-plus/icons-vue'
import {ref,reactive} from 'vue';
const dialogVisible=ref(false);
const formRef=ref();
import {productChange,productAdd} from '@/api/goods/'
const emit = defineEmits(['call-parent'])
const props = defineProps({
  taglistvalue: {
    type: [Array,Object],
    default: () => []
  },
  shop_list: {
    type: [Array,Object],
    default: () => []
  },
  type_list: {
    type: [Array,Object],
    default: () => []
  },
  tag_list:{
    type: [Array,Object],
    default: () => []
  }
})
const check_shop_type=ref([]);
const changShop=(item)=>{
  check_shop_type.value=[];
  for (let i=0;i<props.type_list.length;i++){
    if (props.type_list[i].shop_id==item){
      check_shop_type.value.push(props.type_list[i])
    }
  }
}
const pickerRef = ref();
const formData = reactive({
  id: 0,
  shop_id: '',
  categories_id: [],
  name: "",
  image: "",
  score: "4.00",
  monthly_sales: 5000,
  package_fee: "0.00",
  status: 1,
  inventory: 5000,
  price: "500.00",
  real_price: "300.00",
  recycling_price: "350.00",
  point: 10,
  sort: 0,
  sales_num: 1000,
  describe: "描述",
  is_hot: 2,
  is_tuijian: 2,
  banners: [
  ],
  bannersshow:'',
  tags:[],
  jy_describe:''
})
const removeImg=(index)=>{
  formData.banners.splice(index, 1)
}
const tsTitle=ref('');
const isChange=ref(true);
const handleClose=()=>{
  dialogVisible.value=false;
}
const add=()=>{
  isChange.value=false;
  tsTitle.value='添加商品';
  formData.id=0;
  formData.shop_id='';
  formData.categories_id=[];
  formData.name='';
  formData.image='';
  formData.score='';
  formData.banners=[];
  formData.describe='';
  formData.tags=[];
  check_shop_type.value=[];
  dialogVisible.value=true;
}
const edit=(item)=>{
  isChange.value=true;
  Object.assign(formData, item)
  tsTitle.value='修改商品';
  check_shop_type.value=[];
  for (let i=0;i<props.type_list.length;i++){
       if(props.type_list[i].shop_id==item.shop_id){
         check_shop_type.value.push(props.type_list[i])
       }
  }

  dialogVisible.value=true;
}
const handleChange=(a,b,c)=>{
  if(a!=''){
    formData.banners.push(a);
    formData.bannersshow='';
    pickerRef.value.deleteImg(0);
    nextTick(() => {
      formData.bannersshow = ''
    })
  }
}
defineExpose({
  add,
  edit
})
const activitySend= async ()=>{
  formData.id==0?await productAdd(formData):await productChange(formData)
  dialogVisible.value=false;
  emit('call-parent');
}

</script>
<style scoped>
.img-box {
  position: relative;
  display: inline-block;
  margin-right: 10px;
}

.img-box img {
  width: 150px;
  height: 150px;
  border-radius: 4px;
  object-fit: cover;
}

.delete-icon {
  position: absolute;
  top: 2px;
  right: 2px;
  cursor: pointer;
  color: white;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 50%;
  padding: 3px;
  font-size: 14px;
  transition: 0.2s;
}

.delete-icon:hover {
  background: red;
}
</style>