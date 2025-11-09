

<template>
  <el-dialog
      v-model="dialogVisible"
      :title="tsTitle"
      :width="400"
      :before-close="handleClose"
  >
    <div class="xl:flex">
      <el-form ref="formRef" :model="formData" label-width="auto"  label-position="left">
        <el-form-item label="邀请码" prop="token">
          <el-input v-model="formData.token"></el-input>
        </el-form-item>
        <el-form-item label="奖品" prop="image">
          <el-select v-model="formData.prize_id"  :disabled="formData.id!=0" placeholder="请选择奖品" style="width: 240px">
            <el-option
                v-for="item in votePrizeListvalue"
                :key="item.id"
                :label="item.desc"
                :value="item.id"
            />
          </el-select>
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
import { activityEdit, voteLnvitationCodeAdd} from '@/api/vote'
const emit = defineEmits(['call-parent'])
defineProps({
  votePrizeListvalue: Array,
})
const formData = reactive({
  id: 0,
  token: '',
  prize_id:'',
})
const tsTitle=ref('');
const handleClose=()=>{
  dialogVisible.value=false;
}
const add=()=>{
  tsTitle.value='添加邀请码';
  formData.id=0;
  formData.token='';
  formData.prize_id='';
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
  if(formData.token==''||formData.prize_id==''){
    ElMessage.error('请选择邀请码和奖品');
    return false;
  }
  formData.id==0?await voteLnvitationCodeAdd(formData):await activityEdit(formData)
  dialogVisible.value=false;
  emit('call-parent');
}

</script>