

<template>
  <el-dialog
      v-model="dialogVisible"
      :title="tsTitle"
      :width="800"
      :before-close="handleClose"
  >
    <div class="xl:flex">
      <el-form ref="formRef" :model="formData" label-width="auto"  label-position="left">
        <el-form-item label="名称" prop="name">
          <el-input v-model="formData.name"></el-input>
        </el-form-item>
        <el-form-item label="中文名称(方便修改)" prop="c_name">
          <el-input v-model="formData.cn_name"></el-input>
        </el-form-item>
        <el-form-item label="字体颜色" prop="color">
          <el-input v-model="formData.color"></el-input>
        </el-form-item>
        <el-form-item label="背景颜色" prop="b_color">
          <el-input v-model="formData.b_color"></el-input>
        </el-form-item>
        <el-form-item label="是否热门" prop="is_hot">
          <el-radio-group v-model="formData.is_hot">
            <el-radio :label="1">热门</el-radio>
            <el-radio :label="2">隐藏</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="formData.status">
            <el-radio :label="1">显示</el-radio>
            <el-radio :label="2">隐藏</el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item label="排序" prop="sort">
          <el-input v-model="formData.sort"></el-input>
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
import { productTagAdd, productTagEdit} from '@/api/goods/'
const emit = defineEmits(['call-parent'])
const props = defineProps({
  shoplistvalue: {
    type: [Array,Object],
    default: () => []
  }
})

const formData = reactive({
  id: 0,
  name: '',
  cn_name:'',
  color:'',
  b_color:'',
  is_hot:1,
  status:1,
  sort:0,

})
const tsTitle=ref('');
const isChange=ref(true);
const handleClose=()=>{
  dialogVisible.value=false;
}
const add=()=>{
  isChange.value=false;
  tsTitle.value='添加分类';
  formData.id=0;
  formData.name='';
  formData.cn_name='';
  formData.b_color='';
  formData.is_hot=1;
  formData.sort=0;
  formData.status=1;
  formData.color='';
  dialogVisible.value=true;
}
const edit=(item)=>{
  isChange.value=true;
  Object.assign(formData, item)
  console.log(formData);
  tsTitle.value='添加分类';
  dialogVisible.value=true;
}
defineExpose({
  add,
  edit

})
const activitySend= async ()=>{
  formData.id==0?await productTagAdd(formData):await productTagEdit(formData)
  dialogVisible.value=false;
  emit('call-parent');
}

</script>