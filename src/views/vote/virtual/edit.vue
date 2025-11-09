

<template>
  <el-dialog
      v-model="dialogVisible"
      :title="tsTitle"
      :width="300"
      :before-close="handleClose"
  >
    <div class="xl:flex">
      <el-form ref="formRef" :model="formData" label-width="auto"  label-position="left">
        <el-form-item label="中奖者名称" prop="name">
          <el-input v-model="formData.name"></el-input>
        </el-form-item>
        <el-form-item label="奖品名称" prop="prize_name">
          <el-input v-model="formData.prize_name"></el-input>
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
import {voteVirtualAdd} from '@/api/vote'
const emit = defineEmits(['call-parent'])
const formData = reactive({
  name: '',
  prize_name: '',
})
const tsTitle=ref('');
const handleClose=()=>{
  dialogVisible.value=false;
}
const add=()=>{
  tsTitle.value='添加中奖信息';
  formData.name='';
  formData.prize_name='';
  dialogVisible.value=true;
}
const edit=(item:any)=>{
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
  if(formData.name==''||formData.prize_name==''){
    ElMessage.error('中奖者名称和奖品名称不能为空');
    return false;
  }
  await voteVirtualAdd(formData)
  dialogVisible.value=false;
  emit('call-parent');
}

</script>