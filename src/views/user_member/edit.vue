<template>
	<div class="edit-popup">
		<popup ref="popupRef" :title="popupTitle" :async="true" width="550px" @confirm="handleSubmit"
			@close="handleClose">
			<!-- <el-tabs v-model="lang" @tab-change="handChange">
				<el-tab-pane v-for="(item, index) in languages.list" :key="index" :label="item.name" :name="item.symbol"
					lazy></el-tab-pane>
			</el-tabs> -->
			<el-form ref="formRef" :model="formData" label-width="150px" :rules="formRules" label-position="left">
				<div class="xl:flex">
					<div>
						<el-form-item label="等级名称" prop="name">
							<el-input v-model="formData.name" clearable placeholder="请输入等级名称" />
						</el-form-item>
						<el-form-item label="文字颜色" prop="text_color">
							<color-picker class="max-w-[400px]" v-model="formData.text_color" default-color="#4173ff" />
						</el-form-item>
						<el-form-item label="累积充值" prop="money">
							<el-input v-model="formData.money" type="number" clearable placeholder="请输入累积充值"
								:disabled="formData.id == 1 ? true : false" />
						</el-form-item>
						<el-form-item label="v1个数" prop="level1_num">
							<el-input v-model="formData.level1_num" type="number" clearable placeholder="请输入v1个数"
								:disabled="formData.id == 1 ? true : false" />
						</el-form-item>
						<el-form-item label="投资加息率" prop="item_add_rate">
							<el-input v-model="formData.item_add_rate" type="number" clearable placeholder="请输入投资加息率" />
						</el-form-item>
						<el-form-item label="签到奖励" prop="reward_sign">
							<el-input v-model="formData.reward_sign" type="number" clearable placeholder="请输入签到奖励" />
						</el-form-item>
						<el-form-item label="签到次数" prop="sign_num">
							<el-input v-model="formData.sign_num" type="number" clearable placeholder="请输入签到次数" />
						</el-form-item>
						<el-form-item label="直推升级" prop="reward_djts">
							<el-input v-model="formData.reward_djts" type="number" clearable placeholder="请输入直推升级"
								:disabled="formData.id == 1 ? true : false" />
						</el-form-item>
						<el-form-item label="直推首投" prop="reward_sctz">
							<el-input v-model="formData.reward_sctz" type="number" clearable placeholder="请输入直推首投" />
						</el-form-item>
						<el-form-item label="每日最小提现金额" prop="withdraw_min">
							<el-input v-model="formData.withdraw_min" type="number" clearable
								placeholder="请输入每日最小提现金额" />
						</el-form-item>
						<el-form-item label="每日最大提现金额" prop="withdraw_max">
							<el-input v-model="formData.withdraw_max" type="number" clearable
								placeholder="请输入每日最大提现金额" />
						</el-form-item>
						<el-form-item label="手续费(%)" prop="withdraw_max">
							<el-input type="number" v-model.trim="formData.charge" placeholder="请输入手续费(%)"></el-input>
						</el-form-item>


						<!-- <el-form-item label="量化最低金额" prop="lh_min">
							<el-input v-model="formData.lh_min" type="number" clearable placeholder="请输入量化最低金额" />
						</el-form-item>
						<el-form-item label="量化最高金额" prop="lh_max">
							<el-input v-model="formData.lh_max" type="number" clearable placeholder="请输入量化最高金额" />
						</el-form-item>
						<el-form-item label="最低收益率" prop="rate_min">
							<el-input v-model="formData.rate_min" type="number" clearable placeholder="请输入最低收益率" />
						</el-form-item>
						<el-form-item label="最高收益率" prop="rate_max">
							<el-input v-model="formData.rate_max" type="number" clearable placeholder="请输入最高收益率" />
						</el-form-item>
						<el-form-item label="每日量化次数" prop="lh_num">
							<el-input v-model="formData.lh_num" type="number" clearable placeholder="请输入每日量化次数" />
						</el-form-item> -->
						<el-form-item label="LOGO" prop="logo">
							<material-picker v-model="formData.logo" />
							<div class="form-tips">推荐尺寸：110px*76px</div>
						</el-form-item>
						<el-form-item label="背景图" prop="bg_img">
							<material-picker v-model="formData.bg_img" />
							<div class="form-tips">尺寸：750px*280px</div>
						</el-form-item>
						<el-form-item label="显示状态" prop="is_show" v-if="formData.id != 1">
							<el-switch v-model="formData.is_show" :active-value="1" :inactive-value="0" />
						</el-form-item>

						<el-form-item label="是否开启" prop="is_open">
							<!-- <el-radio-group v-model="formData.is_open">
								<el-radio value="1" size="large">开启</el-radio>
								<el-radio value="0" size="large">关闭</el-radio>
							</el-radio-group> -->
							<el-switch v-model="formData.is_open" :active-value="1" :inactive-value="0" />
						</el-form-item>


					</div>
				</div>
			</el-form>
		</popup>
	</div>
</template>

<script lang="ts" setup name="userMemberEdit">
import type { FormInstance } from 'element-plus'
import Popup from '@/components/popup/index.vue'
import { apiUserMemberAdd, apiUserMemberEdit, apiUserMemberDetail, apiUserMemberAll } from '@/api/user_member'
import { apiLanguageAll } from '@/api/setting/language'
import feedback from '@/utils/feedback'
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
	return mode.value == 'edit' ? '编辑会员等级' : '新增会员等级'
})

const vips = reactive({
	list: [],
})
// const languages = reactive({
// 	list: [{
// 		id: '',
// 		name: '',
// 		symbol: ''
// 	}],
// 	symbol: ''
// })

// const active = ref(0);
// const lang = ref("");
// const lang_1 = ref("");//切换前一个
// let langs = reactive([]);

// 表单数据
const formData = reactive({
	id: '',
	name: '',
	bg_img: '',
	logo: '',
	text_color: '#4173ff',
	money: 0,
	level1_num: 0,
	level1_vip_id: 1,
	lh_min: '',
	lh_max: '',
	rate_min: 0,
	rate_max: 0,
	lh_num: 1,
	sign_num: 1,
	is_show: 1,
	item_num: 999,
	item_add_rate: 0,
	reward_sign: 0,
	reward_djts: 0,
	reward_sctz: 0,
	// langs:[]
	withdraw_min: 0, //每日最小提现金额
	withdraw_max: 0, //每日最大提现金额
	charge: 0, //手续费
	is_open: '1', //
})


// 表单验证
const formRules = reactive<any>({
	name: [{
		required: true,
		message: '请输入等级名称',
		trigger: ['blur']
	}],
	bg_img: [{
		required: true,
		message: '请选择背景图',
		trigger: ['blur']
	}],
	logo: [{
		required: true,
		message: '请选择LOGO',
		trigger: ['blur']
	}],
	text_color: [{
		required: true,
		message: '请输入文字颜色',
		trigger: ['blur']
	}],
	money: [{
		required: true,
		message: '请输入累积投资',
		trigger: ['blur']
	}],
	level1_num: [{
		required: true,
		message: '请输入v1个数',
		trigger: ['blur']
	}],
	// level1_vip_id: [{
	// 	required: true,
	// 	message: '请选择推荐人等级',
	// 	trigger: ['blur']
	// }],
	sign_num: [{
		required: true,
		message: '请输入每日签到次数',
		trigger: ['blur']
	}],
	item_add_rate: [{
		required: true,
		message: '请输入投资加息率',
		trigger: ['blur']
	}],
	reward_sign: [{
		required: true,
		message: '请输入签到奖励',
		trigger: ['blur']
	}],
	reward_djts: [{
		required: true,
		message: '请输入直推升级',
		trigger: ['blur']
	}],
	reward_sctz: [{
		required: true,
		message: '请输入直推首投',
		trigger: ['blur']
	}],
	withdraw_min: [{
		required: true,
		message: '每日最小提现金额',
		trigger: ['blur']
	}],
	withdraw_max: [{
		required: true,
		message: '每日最大提现金额',
		trigger: ['blur']
	}],
	// lh_min: [{
	// 	required: true,
	// 	message: '请输入量化最低金额',
	// 	trigger: ['blur']
	// }],
	// lh_max: [{
	// 	required: true,
	// 	message: '请输入量化最高金额',
	// 	trigger: ['blur']
	// }],
	// rate_min: [{
	// 	required: true,
	// 	message: '请输入量化最低收益率',
	// 	trigger: ['blur']
	// }],
	// rate_max: [{
	// 	required: true,
	// 	message: '请输入量化最高收益率',
	// 	trigger: ['blur']
	// }],
	// lh_num: [{
	// 	required: true,
	// 	message: '请输入每日量化次数',
	// 	trigger: ['blur']
	// }],
	is_show: [{
		required: true,
		message: '请选择显示状态',
		trigger: ['blur']
	}],

	is_open: [{
		required: true,
		message: '请选择是否开启',
		trigger: ['blur']
	}],
})


// 获取详情
const setFormData = async (data: Record<any, any>) => {
	for (const key in formData) {
		if (data[key] != null && data[key] != undefined) {
			//@ts-ignore
			formData[key] = data[key]
		}
	}
	// langs = data['langs'];

}

const getDetail = async (row: Record<string, any>) => {
	const data = await apiUserMemberDetail({
		id: row.id
	})
	setFormData(data)
}


// 提交按钮
const handleSubmit = async () => {
	await formRef.value?.validate()

	// //数组存储
	// let arr = {
	// 	'lang': lang.value,
	// 	// 'content': formData.content,
	// }

	// //数组更新
	// let array = pushArr(langs, lang.value, arr);
	// langs = array;

	// //查询首个语言是否填写
	// let exists = false;
	// let langs_key = 0;
	// Object.keys(langs).forEach((key) => {
	// 	if (langs[key]['lang'] == languages.list[0]['symbol']) {
	// 		if(langs[key]['name']!=""){
	// 			exists = true;
	// 			langs_key = parseInt(key);
	// 		}
	// 	}
	// })
	// if(!exists) return feedback.msgError('首个语言必填');

	// //输入初始化
	// let arr2 = langs[langs_key];
	// Object.keys(arr2).forEach((key) => {
	// 	//@ts-ignore
	// 	formData[key] = arr2[key]
	// })

	// formData.langs = langs;

	const data = { ...formData, }
	mode.value == 'edit'
		? await apiUserMemberEdit(data)
		: await apiUserMemberAdd(data)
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

const getData = async () => {
	const data = await apiUserMemberAll()
	vips.list = data;
	// const data = await apiLanguageAll()
	// languages.list = data;
	// languages.symbol = data[0]['symbol'];
	// lang.value = languages.symbol;
}
//数组替换，存在替换，不存在追加
// const pushArr = (arr : any, lang : string, params : any) => {
// 	let result = false;
// 	Object.keys(arr).forEach((key) => {
// 		if (arr[key]['lang'] == lang) {
// 			arr[key] = params;
// 			result = true;
// 		}
// 	})

// 	if (!result) {
// 		arr.push(params);
// 	}
// 	return arr;
// }
//标签切换
// const handChange = async (data : string) => {
// 	let lang_last = lang_1.value;
// 	lang_1.value = data
// 	const index = languages.list.findIndex((item) => item.symbol === data);
// 	active.value = index;

// 	//数组存储
// 	if (lang_last != "") {
// 		let arr = {
// 			'lang': lang_last,
// 			// 'content': formData.content,
// 		}
// 		let array = pushArr(langs, lang_last, arr);
// 		langs = array;
// 	}
// 	//输入初始化
// 	let arr2 = {
// 		'lang': "",
// 		// 'content': "",
// 	}
// 	Object.keys(langs).forEach((key) => {
// 		if (langs[key]['lang'] == data) {
// 			arr2 = langs[key];
// 		}
// 	})

// 	if (lang_last != "") {
// 		Object.keys(arr2).forEach((key) => {
// 			//@ts-ignore
// 			formData[key] = arr2[key]
// 		})
// 	}
// }

defineExpose({
	open,
	setFormData,
	getDetail
})
getData()
</script>