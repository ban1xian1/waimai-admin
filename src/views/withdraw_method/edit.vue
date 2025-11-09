<template>
	<div class="edit-popup">
		<popup ref="popupRef" :title="popupTitle" :async="true" width="550px" @confirm="handleSubmit"
			@close="handleClose">
			<el-form ref="formRef" :model="formData" label-width="90px" :rules="formRules">
				<el-form-item label="所属语言" prop="lang_id">
					<el-select class="flex-1" v-model="formData.lang_id" placeholder="请选择所属语言" clearable>
						<el-option label="通用" :value="0" />
						<el-option v-for="item in optionsData.languages" :key="item.id" :label="item.name"
							:value="item.id" />
					</el-select>
				</el-form-item>
				<el-form-item label="类型" prop="type">
					<el-select class="flex-1" :disabled="formData.id!=''" v-model="formData.type" clearable placeholder="请选择类型">
						<el-option v-for="(item, index) in dictData.withdraw_type" :key="index" :label="item.name"
							:value="parseInt(item.value)" />
					</el-select>
				</el-form-item>
				<el-form-item label="名称" prop="name">
					<el-input v-model="formData.name" clearable placeholder="请输入名称" />
				</el-form-item>
				<el-form-item label="LOGO" prop="logo">
					<material-picker v-model="formData.logo" />
				</el-form-item>
				<el-form-item label="货币符号" prop="symbol">
					<el-input v-model="formData.symbol" clearable placeholder="请输入货币符号" />
				</el-form-item>
				<el-form-item label="汇率" prop="rate">
					<el-input v-model="formData.rate" clearable placeholder="请输入汇率" />
				</el-form-item>
				<el-form-item label="显示精度" prop="precision">
					<el-input v-model="formData.precision" clearable placeholder="请输入显示精度" />
				</el-form-item>
				<el-form-item label="手续费" prop="charge">
					<el-input v-model="formData.charge" clearable placeholder="请输入手续费" />
				</el-form-item>
				<el-form-item label="上传二维码" prop="is_qrcode" v-if="formData.type==1">
					<el-switch v-model="formData.is_qrcode" :active-value="1" :inactive-value="0" />
				</el-form-item>
				<el-form-item label="显示状态" prop="is_show">
					<el-radio-group v-model="formData.is_show" placeholder="请选择显示状态">
						<el-radio v-for="(item, index) in dictData.show_status" :key="index"
							:label="parseInt(item.value)">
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

<script lang="ts" setup name="withdrawMethodEdit">
	import type { FormInstance } from 'element-plus'
	import Popup from '@/components/popup/index.vue'
	import { useDictOptions } from '@/hooks/useDictOptions'
	import { apiWithdrawMethodAdd, apiWithdrawMethodEdit, apiWithdrawMethodDetail } from '@/api/withdraw_method'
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
		return mode.value == 'edit' ? '编辑提现方式' : '新增提现方式'
	})

	// 表单数据
	const formData = reactive({
		id: '',
		lang_id: '',
		type: '',
		name: '',
		logo: '',
		symbol: '',
		rate: 1,
		precision: 2,
		charge: 0,
		is_qrcode: 1,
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
		type: [{
			required: true,
			message: '请选择类型',
			trigger: ['blur']
		}],
		name: [{
			required: true,
			message: '请输入名称',
			trigger: ['blur']
		}],
		symbol: [{
			required: true,
			message: '请输入货币符号',
			trigger: ['blur']
		}],
		rate: [{
			required: true,
			message: '请输入汇率',
			trigger: ['blur']
		}],
		precision: [{
			required: true,
			message: '请输入显示精度',
			trigger: ['blur']
		}],
		charge: [{
			required: true,
			message: '请输入手续费',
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
	const setFormData = async (data : Record<any, any>) => {
		for (const key in formData) {
			if (data[key] != null && data[key] != undefined) {
				//@ts-ignore
				formData[key] = data[key]
			}
		}


	}

	const getDetail = async (row : Record<string, any>) => {
		const data = await apiWithdrawMethodDetail({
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
		const data = { ...formData, }
		mode.value == 'edit'
			? await apiWithdrawMethodEdit(data)
			: await apiWithdrawMethodAdd(data)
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