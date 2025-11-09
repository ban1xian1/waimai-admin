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
                <el-form-item label="所属语言" prop="lang_id">
                	<el-select class="flex-1" v-model="formData.lang_id" placeholder="请选择所属语言" clearable>
                		<el-option v-for="item in optionsData.languages" :key="item.id" :label="item.name"
                			:value="item.id" />
                	</el-select>
                </el-form-item>
                <el-form-item label="银行名称" prop="name">
                    <el-input v-model="formData.name" clearable placeholder="请输入银行名称" />
                </el-form-item>
                <el-form-item label="银行编码" prop="code">
                    <el-input v-model="formData.code" clearable placeholder="请输入银行编码" />
                </el-form-item>
                <el-form-item label="LOGO" prop="logo">
                    <material-picker v-model="formData.logo" />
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
                    <el-input v-model="formData.sort" clearable placeholder="请输入排序" />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>

<script lang="ts" setup name="withdrawBankEdit">
import type { FormInstance } from 'element-plus'
import Popup from '@/components/popup/index.vue'
import { useDictOptions } from '@/hooks/useDictOptions'
import { apiWithdrawBankAdd, apiWithdrawBankEdit, apiWithdrawBankDetail } from '@/api/withdraw_bank'
import { apiLanguageAll } from '@/api/setting/language'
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
    return mode.value == 'edit' ? '编辑可提现银行' : '新增可提现银行'
})

// 表单数据
const formData = reactive({
    id: '',
    lang_id: '',
    name: '',
    code: '',
    logo: '',
    is_show: 1,
    sort: 0,
})


// 表单验证
const formRules = reactive<any>({
    lang_id: [{
        required: true,
        message: '请输入所属语言',
        trigger: ['blur']
    }],
    name: [{
        required: true,
        message: '请输入银行名称',
        trigger: ['blur']
    }],
    is_show: [{
        required: true,
        message: '请选择显示状态',
        trigger: ['blur']
    }],
    sort: [{
        required: true,
        message: '请输入排序',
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
    const data = await apiWithdrawBankDetail({
        id: row.id
    })
    setFormData(data)
}

const { optionsData } = useDictOptions<{
		languages : any[]
	}>({
		languages: {
			api: apiLanguageAll
		}
	})


// 提交按钮
const handleSubmit = async () => {
    await formRef.value?.validate()
    const data = { ...formData,  }
    mode.value == 'edit' 
        ? await apiWithdrawBankEdit(data) 
        : await apiWithdrawBankAdd(data)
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
