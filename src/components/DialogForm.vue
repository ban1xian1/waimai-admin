<template>
  <el-dialog v-model="visible" :title="title" width="520px" destroy-on-close>
    <el-form label-width="120px">
      <el-form-item
          v-for="(field, idx) in localFields"
          :key="field.key ?? idx"
          :label="field.label"
      >
        <!-- 动态组件：返回的是组件对象（ElInput / ElSelect / ElSwitch） -->
        <component
            :is="resolveComponent(field)"
            v-model="field.value"
            v-bind="field.props"
        >
          <!-- select 的 options 作为子元素插入 -->
          <template v-if="field.type === 'select'">
            <el-option
                v-for="opt in field.options || []"
                :key="opt.value"
                :label="opt.label"
                :value="opt.value"
            />
          </template>
        </component>
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button @click="onCancel">取消</el-button>
      <el-button type="primary" @click="onConfirm">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref } from 'vue'
// 引入组件对象（不要只用字符串名）
import { ElInput, ElSelect, ElSwitch, ElOption } from 'element-plus'

const visible = ref(false)
const title = ref('')
const localFields = ref([])

let _resolve, _reject

// open 返回 Promise，外部 await dialogRef.open(...)
const open = (options = {}) => {
  title.value = options.title || '填写信息'
  // 做一次浅复制，保证内部可控
  localFields.value = (options.fields || []).map(f => ({
    label: f.label || '',
    key: f.key || '',
    type: f.type || 'text', // text | textarea | select | switch
    value: f.value ?? '',
    props: f.props || {},    // 额外 props 透传给组件
    options: f.options || [] // select 的选项
  }))
  visible.value = true

  return new Promise((resolve, reject) => {
    _resolve = resolve
    _reject = reject
  })
}

const onConfirm = () => {
  const result = {}
  localFields.value.forEach(f => (result[f.key] = f.value))
  visible.value = false
  _resolve?.(result)
}

const onCancel = () => {
  visible.value = false
  _reject?.(new Error('cancel'))
}

// 返回组件引用，而不是字符串（确保 v-model 生效）
const resolveComponent = (field) => {
  if (field.type === 'select') return ElSelect
  if (field.type === 'switch') return ElSwitch
  // textarea 也是用 ElInput，但需要传 props.type = 'textarea'
  return ElInput
}

defineExpose({ open })
</script>

<!--try {-->
<!--const res = await dialogRef.value.open({-->
<!--title: '修改信息',-->
<!--fields: [-->
<!--{ label: '用户名', key: 'name', type: 'text', value: '张三', props: { placeholder: '请输入用户名' } },-->
<!--{ label: '备注', key: 'remark', type: 'textarea', value: '', props: { placeholder: '多行输入', rows: 4 } },-->
<!--{ label: '性别', key: 'gender', type: 'select', value: '', options: [{label:'男',value:'m'},{label:'女',value:'f'}], props: { placeholder: '请选择' } },-->
<!--{ label: '启用', key: 'enabled', type: 'switch', value: true }-->
<!--]-->
<!--})-->
<!--console.log('输入结果：', res)-->
<!--} catch {-->
<!--console.log('取消操作')-->
<!--}&lt;!&ndash;&ndash;&gt;-->