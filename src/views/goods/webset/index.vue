

<template>
  <div class="xl:flex" style="width: 100%;background-color: white">
    <el-form class="formRef" ref="formRef" :model="formData" label-width="auto"  label-position="left">
      <el-form-item label="网站名称" prop="site_name">
        <el-input v-model="formData.site_name"></el-input>
      </el-form-item>
      <el-form-item label="网站logo"  prop="site_logo">
        <material-picker v-model="formData.site_logo"  />
      </el-form-item>
      <el-form-item label="关于我们" prop="about_us">
        <editor class="flex-1" v-model="formData.about_us" :height="500" :width="375" />
      </el-form-item>
      <el-form-item class="formRef_button">

        <el-button type="primary" @click="Send">
          提交
        </el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<style scoped lang="scss" >

</style>
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { Close } from '@element-plus/icons-vue'
import {ref,reactive,onMounted } from 'vue';
const dialogVisible=ref(false);
const formRef=ref();
import {webSetLists,webSetEdit} from '@/api/goods/'


const pickerRef = ref();
const formData = reactive({
  id: 0,
  site_name: '',
  site_logo: '',
  about_us: '',

})
onMounted(()=>{
  getData();
})
const  getData=async ()=>{
  webSetLists({}).then(function (e){
        Object.assign(formData,e);
  }).catch(function (e){

  })
}
const  Send=()=>{
  ElMessageBox.confirm(
      '您确定要提交吗？',   // 提示内容
      '确认提交',           // 标题
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }
  ).then(() => {
    webSetEdit(formData).then(function (e){

    }).catch(function (e){
      ElMessage({
        type: 'error',
        message: e.message
      })
    })

  }).catch(() => {
    // 用户点击“取消”
    ElMessage({
      type: 'info',
      message: '已取消提交'
    })
  })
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
.p-4{
  background-color: white!important;
}
.formRef{
  width: 50%;
  margin: 0 auto;
  margin-top: 10px;
  min-width: 400px;

}


.el-form-item__content{
  justify-content: flex-end!important;
}
</style>