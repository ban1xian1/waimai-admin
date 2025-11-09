

<template>
  <el-dialog
      v-model="dialogVisible"
      :title="tsTitle"
      :width="800"
      :before-close="handleClose"
  >
    <div class="xl:flex">
      <el-form ref="formRef" :model="formData" label-width="auto"  label-position="left">
        <el-form-item label="名称" prop="title">
          <el-input v-model="formData.glb_name"></el-input>
        </el-form-item>
        <el-form-item label="中文名称" prop="title">
          <el-input v-model="formData.name"></el-input>
        </el-form-item>
        <el-form-item label="图片" prop="image">
          <material-picker v-model="formData.image" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="formData.status">
            <el-radio :label="1">显示</el-radio>
            <el-radio :label="2">隐藏</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input v-model="formData.sort" type="number"></el-input>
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
import {activityAdd,activityEdit} from '@/api/vote'
import {tagAdd,tagEdit} from "@/api/goods/";
const emit = defineEmits(['call-parent'])
const formData = reactive({
  id: 0,
  name: '',
  glb_name: '',
  image: '',
  status: 1,
  sort: 0,

})
const tsTitle=ref('');
const handleClose=()=>{
  dialogVisible.value=false;
}
const add=()=>{
  tsTitle.value='添加活动';
  formData.id=0;
  formData.name='';
  formData.glb_name='';
  formData.status=1;
  formData.image=' ';
  dialogVisible.value=true;
}
const edit=(item)=>{
  Object.assign(formData, item)
  console.log(item);
  tsTitle.value='编辑活动';
  dialogVisible.value=true;
}
defineExpose({
  add,
  edit

})
const activitySend= async ()=>{
  formData.id==0?await tagAdd(formData):await tagEdit(formData)
  dialogVisible.value=false;
  emit('call-parent');
}

</script>