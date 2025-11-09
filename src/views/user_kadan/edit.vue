<template>
    <div class="edit-popup">
        <popup
            ref="popupRef"
            :title="popupTitle"
            :async="true"
            width="550px"
            @confirm="handleSubmit"
            @close="handleClose"
        >
            <el-form ref="formRef" :model="formData" label-width="90px" :rules="formRules">
                <el-form-item label="第几单" prop="num">
                    <el-input v-model="formData.num" clearable placeholder="请输入第几单" />
                </el-form-item>
                <el-form-item label="订单金额" prop="money">
                    <el-input v-model="formData.money" clearable placeholder="请输入订单金额" />
                </el-form-item>
                <el-form-item label="佣金" prop="commission">
                    <el-input v-model="formData.commission" clearable placeholder="请输入佣金" />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>

<script lang="ts" setup name="userKadanEdit">
import type { FormInstance } from 'element-plus'
import Popup from '@/components/popup/index.vue'
import { apiUserKadanAdd, apiUserKadanEdit, apiUserKadanDetail } from '@/api/user_kadan'
import { timeFormat } from '@/utils/util'
import type { PropType } from 'vue'
defineProps({
    dictData: {
        type: Object as PropType<Record<string, any[]>>,
        default: () => ({})
    }
})
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')


// 弹窗标题
const popupTitle = computed(() => {
    return mode.value == 'edit' ? '编辑卡单规则' : '新增卡单规则'
})

// 表单数据
const formData = reactive({
    id: '',
    num: '',
    money: '',
    commission: '',
})


// 表单验证
const formRules = reactive<any>({
    user_id: [{
        required: true,
        message: '请输入用户',
        trigger: ['blur']
    }],
    sn: [{
        required: true,
        message: '请输入订单编号',
        trigger: ['blur']
    }],
    num: [{
        required: true,
        message: '请输入第几单',
        trigger: ['blur']
    }],
    money: [{
        required: true,
        message: '请输入订单金额',
        trigger: ['blur']
    }],
    commission: [{
        required: true,
        message: '请输入佣金',
        trigger: ['blur']
    }]
})


// 获取详情
const setFormData = async (data: Record<any, any>) => {
    for (const key in formData) {
        if (data[key] != null && data[key] != undefined) {
            //@ts-ignore
            formData[key] = data[key]
        }
    }
    
    
}

const getDetail = async (row: Record<string, any>) => {
    const data = await apiUserKadanDetail({
        id: row.id
    })
    setFormData(data)
}


// 提交按钮
const handleSubmit = async () => {
    await formRef.value?.validate()
    const data = { ...formData,  }
    mode.value == 'edit' 
        ? await apiUserKadanEdit(data) 
        : await apiUserKadanAdd(data)
    popupRef.value?.close()
    emit('success')
}

//打开弹窗
const open = (type = 'add') => {
    mode.value = type
    popupRef.value?.open()
}

// 关闭回调
const handleClose = () => {
    emit('close')
}



defineExpose({
    open,
    setFormData,
    getDetail
})
</script>
