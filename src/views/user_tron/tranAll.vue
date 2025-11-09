<template>
	<popup ref="popupRef" title="归集" width="500px" @confirm="handleConfirm" :async="true" @close="popupClose">
		<div class="pr-8">
			<el-form ref="formRef" :model="formData" label-width="120px" :rules="formRules">
				<el-form-item label="钱包留取金额" prop="rem_money">
					<el-input :model-value="formData.rem_money" placeholder="请输入钱包留取金额" type="number"
						@input="numberValidate" />
				</el-form-item>
				<el-form-item label="最低归集金额" prop="min_money">
					<el-input :model-value="formData.min_money" placeholder="请输入最低归集金额" type="number"
						@input="numberValidate2" />
				</el-form-item>	
				<el-form-item label="转入地址" prop="in_addr">
					<el-input v-model="formData.in_addr" placeholder="请输入转入地址" clearable />
				</el-form-item>
			</el-form>
		</div>
	</popup>
</template>
<script lang="ts" setup>
	import Popup from '@/components/popup/index.vue'
	import type { FormInstance, FormRules } from 'element-plus'
	import feedback from '@/utils/feedback'
	const formRef = shallowRef<FormInstance>()
	const props = defineProps({
		show: {
			type: Boolean,
			required: true
		},
	})
	const emit = defineEmits<{
		(event : 'update:show', value : boolean) : void
		(event : 'confirm', value : any) : void
	}>()
	const formData = reactive({
		rem_money: '',
		min_money: '',
		in_addr: '',
	})
	const popupRef = shallowRef<InstanceType<typeof Popup>>()


	const formRules : FormRules = {
		rem_money: [
			{
				required: true,
				message: '请输入钱包留取金额'
			}
		],
		min_money: [
			{
				required: true,
				message: '请输入最低归集金额'
			}
		],
		in_addr: [
			{
				required: true,
				message: '请输入转入地址'
			}
		],
	}
	const numberValidate = (value : string) => {
		if (value.includes('-')) {
			return feedback.msgError('请输入正整数')
		}
		formData.rem_money = value
	}
	const numberValidate2 = (value : string) => {
		if (value.includes('-')) {
			return feedback.msgError('请输入正整数')
		}
		formData.min_money = value
	}
	const handleConfirm = async () => {
		await formRef.value?.validate()
		emit('confirm', formData)
	}

	const popupClose = () => {
		emit('update:show', false)
		formRef.value?.resetFields()
	}
	watch(
		() => props.show,
		(val) => {
			if (val) {
				popupRef.value?.open()
			} else {
				popupRef.value?.close()
			}
		}
	)
</script>