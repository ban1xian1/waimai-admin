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
          <el-input-number v-model="formData.sort"></el-input-number>
        </el-form-item>
        <el-form-item label="专家描述" prop="content" v-if="1==2">
          <editor class="flex-1" v-model="formData.content" :height="500" :width="375" />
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
import {voteExpertAdd, voteExpertUpdate} from '@/api/vote'
const emit = defineEmits(['call-parent'])

//const props = defineProps(['activitylist'])
//console.log(props)

const formData = reactive({
  id: 0,
  name: '',
  status:1,
  content: '',
  image: '',
  sort:0,
})
const tsTitle=ref('');
const handleClose=()=>{
  dialogVisible.value=false;
}
const add=()=>{
  formData.id=0;
  formData.name='';
  formData.status=1;
  formData.content=' ';
  formData.image='';
  tsTitle.value='添加专家';
  dialogVisible.value=true;
}
const edit=(item: any)=>{
  Object.assign(formData, item)
  console.log(item);
  tsTitle.value='编辑专家';
  dialogVisible.value=true;
}
defineExpose({
  add,
  edit
})
const activitySend= async ()=>{
  if(formData.name==''){
    ElMessage.error('名称不能为空');
    return false;
  }
  if(formData.image==''){
    ElMessage.error('图片不能为空');
    return false;
  }
  formData.id==0?await voteExpertAdd(formData):await voteExpertUpdate(formData)
  dialogVisible.value=false;
  emit('call-parent');

}

</script>