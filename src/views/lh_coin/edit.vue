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
                <el-form-item label="货币名称" prop="name">
                    <el-input v-model="formData.name" clearable placeholder="请输入货币名称" />
                </el-form-item>
                <el-form-item label="Logo" prop="logo">
                    <material-picker v-model="formData.logo" />
                </el-form-item>
                <el-form-item label="货币符号" prop="symbol">
                    <el-input v-model="formData.symbol" clearable placeholder="请输入货币符号" />
                </el-form-item>
                <el-form-item label="货币标识" prop="symbol_market">
                    <el-input v-model="formData.symbol_market" clearable placeholder="请输入货币标识" />
					<div class="form-tips">用于更新汇率，请根据网站配置->行情数据来填写，否则汇率不会自动更新</div>
                </el-form-item>
                <el-form-item label="价格" prop="price">
                    <el-input v-model="formData.price" type="number" clearable placeholder="请输入价格" />
                </el-form-item>
                <el-form-item label="买入平台" prop="buy_name">
                    <el-input v-model="formData.buy_name" clearable placeholder="请输入买入平台" />
                </el-form-item>
                <el-form-item label="卖出平台" prop="sale_name">
                    <el-input v-model="formData.sale_name" clearable placeholder="请输入卖出平台" />
                </el-form-item>
                <el-form-item label="显示状态" prop="is_show">
                    <el-radio-group v-model="formData.is_show" placeholder="请选择显示状态">
                        <el-radio 
                            v-for="(item, index) in dictData.show_status"
                            :key="index"
                            :label="parseInt(item.value)"
                        >
                            {{ item.name }}
                        </el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="排序" prop="sort">
                    <el-input v-model="formData.sort" type="number" clearable placeholder="请输入排序" />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>

<script lang="ts" setup name="lhCoinEdit">
import type { FormInstance } from 'element-plus'
import Popup from '@/components/popup/index.vue'
import { apiLhCoinAdd, apiLhCoinEdit, apiLhCoinDetail } from '@/api/lh_coin'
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
    return mode.value == 'edit' ? '编辑量化货币' : '新增量化货币'
})

// 表单数据
const formData = reactive({
    id: '',
    name: '',
    logo: '',
    symbol: 'USDT',
	symbol_market: '',
	price: '',
    buy_name: '',
    sale_name: '',
    is_show: 1,
    sort: 0,
})


// 表单验证
const formRules = reactive<any>({
    name: [{
        required: true,
        message: '请输入货币名称',
        trigger: ['blur']
    }],
    logo: [{
        required: true,
        message: '请选择Logo',
        trigger: ['blur']
    }],
    symbol: [{
        required: true,
        message: '请输入货币符号',
        trigger: ['blur']
    }],
	symbol_market: [{
		required: true,
		message: '请输入货币标识',
		trigger: ['blur']
	}],
	price: [{
		required: true,
		message: '请输入价格',
		trigger: ['blur']
	}],
    buy_name: [{
        required: true,
        message: '请输入买入平台',
        trigger: ['blur']
    }],
    sale_name: [{
        required: true,
        message: '请输入卖出平台',
        trigger: ['blur']
    }],
    is_show: [{
        required: true,
        message: '请选择显示状态',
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
    const data = await apiLhCoinDetail({
        id: row.id
    })
    setFormData(data)
}


// 提交按钮
const handleSubmit = async () => {
    await formRef.value?.validate()
    const data = { ...formData,  }
    mode.value == 'edit' 
        ? await apiLhCoinEdit(data) 
        : await apiLhCoinAdd(data)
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
