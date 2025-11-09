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
            <el-form ref="formRef" :model="formData" label-width="120px" :rules="formRules">
                <el-form-item label="语言名称(中文)" prop="name">
                    <el-input v-model="formData.name" clearable placeholder="请输入语言名称" />
                </el-form-item>
				<el-form-item label="语言名称" prop="name_loc">
				    <el-input v-model="formData.name_loc" clearable placeholder="请输入语言名称" />
				</el-form-item>
				<el-form-item v-if="formData.id==''" label="语言标识" prop="symbol">
				    <el-input v-model="formData.symbol" clearable placeholder="请输入语言标识" />
				</el-form-item>
				<el-form-item label="翻译标识" prop="trans_symbol">
				    <el-input v-model="formData.trans_symbol" clearable placeholder="请输入翻译标识" />
				</el-form-item>
               <!-- <el-form-item label="LOGO" prop="logo">
                    <material-picker v-model="formData.logo" />
                </el-form-item> -->
                <!-- <el-form-item label="显示精度" prop="precision">
                    <el-input v-model="formData.precision" clearable placeholder="请输入显示精度" />
                </el-form-item> -->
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
				<el-form-item label="时间格式" prop="time_format">
				    <el-input v-model="formData.time_format" clearable placeholder="请输入时间格式" />
				</el-form-item>
                <el-form-item label="排序" prop="sort">
                    <el-input v-model="formData.sort" clearable placeholder="请输入排序" />
                </el-form-item>
            </el-form>
        </popup>
    </div>
</template>

<script lang="ts" setup name="languageEdit">
import type { FormInstance } from 'element-plus'
import Popup from '@/components/popup/index.vue'
import { apiLanguageAdd, apiLanguageEdit, apiLanguageDetail } from '@/api/setting/language'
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
    return mode.value == 'edit' ? '编辑语言' : '新增语言'
})

// 表单数据
const formData = reactive({
    id: '',
    name: '',
    name_loc: '',
    logo: '',
    precision: 2,
	time_format: 'Y/m/d H:i:s',
    is_show: 1,
    sort: 0,
	symbol:'',
	trans_symbol:''
})


// 表单验证
const formRules = reactive<any>({
    name: [{
        required: true,
        message: '请输入语言名称',
        trigger: ['blur']
    }],
	name_loc: [{
	    required: true,
	    message: '请输入语言名称',
	    trigger: ['blur']
	}],
	symbol: [{
	    required: true,
	    message: '请输入语言标识',
	    trigger: ['blur']
	}],
	trans_symbol: [{
	    required: true,
	    message: '请输入翻译标识',
	    trigger: ['blur']
	}],
    precision: [{
        required: true,
        message: '请输入显示精度',
        trigger: ['blur']
    }],
	time_format: [{
	    required: true,
	    message: '请输入时间格式',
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
    const data = await apiLanguageDetail({
        id: row.id
    })
    setFormData(data)
}


// 提交按钮
const handleSubmit = async () => {
    await formRef.value?.validate()
    const data = { ...formData,  }
    mode.value == 'edit' 
        ? await apiLanguageEdit(data) 
        : await apiLanguageAdd(data)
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
