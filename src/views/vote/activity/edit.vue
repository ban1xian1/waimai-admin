

<template>
  <el-dialog
      v-model="dialogVisible"
      :title="tsTitle"
      :width="800"
      :before-close="handleClose"
  >
    <div class="xl:flex">
      <el-form ref="formRef" :model="formData" label-width="auto"  label-position="left">
        <el-form-item label="标题" prop="title">
          <el-input v-model="formData.title"></el-input>
        </el-form-item>
        <el-form-item label="开始时间" prop="open_time">
          <el-date-picker
              :model-value="[formData.start_time, formData.end_time]"
              type="datetimerange"
              range-separator="至"
              start-placeholder="请选择开始时间"
              end-placeholder="请选择结束时间"
              format="YYYY-MM-DD HH:mm:ss"
              value-format="YYYY-MM-DD HH:mm:ss"
              @update:model-value="([start, end]) => {
                      formData.start_time = start
                      formData.end_time = end
              }"
          />
        </el-form-item>
        <el-form-item label="活动图片" prop="image">
          <material-picker v-model="formData.image" />
        </el-form-item>
        <el-form-item label="ip每日限投" prop="ip_date" >
          <el-input-number v-model="formData.ip_date" :min="0" :max="99999999" />
          <span style="color: red;margin-left: 5px;">单个ip每日限制投票次数0不限制</span>
        </el-form-item>
        <el-form-item label="ip每日单会员限投" prop="ip_date_user">
          <el-input-number v-model="formData.ip_date_user" :min="0" :max="99999999" />
          <span style="color: red;margin-left: 5px;">单个ip对单个活动角色每日限制投票次数0不限制</span>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="formData.status">
            <el-radio :label="1">显示</el-radio>
            <el-radio :label="2">隐藏</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="活动描述" prop="content">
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
import {activityAdd,activityEdit} from '@/api/vote'
const emit = defineEmits(['call-parent'])
const formData = reactive({
  id: 0,
  title: '',
  status: 1,
  start_time: '',
  end_time: '',
  content: '',
  image: '',
  ip_date:0,
  ip_date_user:0
})
const tsTitle=ref('');
const handleClose=()=>{
  dialogVisible.value=false;
}
const add=()=>{
  tsTitle.value='添加活动';
  formData.id=0;
  formData.title='';
  formData.start_time='';
  formData.end_time='';
  formData.content=' ';
  formData.image='';
  formData.ip_date=0;
  formData.ip_date_user=0;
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
  if(formData.start_time==''||formData.end_time==''){
    ElMessage.error('请选择活动时间');
    return false;
  }
  if(formData.image==''){
    ElMessage.error('图片不能为空');
    return false;
  }
  formData.id==0?await activityAdd(formData):await activityEdit(formData)
  dialogVisible.value=false;
  emit('call-parent');
}

</script>