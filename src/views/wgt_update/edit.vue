<template>
	<div class="edit-popup">
		<popup ref="popupRef" :title="popupTitle" :async="true" width="550px" @confirm="handleSubmit"
			@close="handleClose">

			<el-form ref="formRef" :model="formData" label-width="120px" :rules="formRules">

				<el-form-item label="标题" prop="title">
					<el-input v-model="formData.title" clearable placeholder="请输入标题" />
				</el-form-item>
        <el-form-item label="版本" prop="version">
          <el-input v-model="formData.version" clearable placeholder="请输入版本" />
        </el-form-item>
        <el-form-item label="版本编号" prop="version_num">
          <el-input v-model="formData.version_num" clearable placeholder="请输入版本编号" type="number" />
        </el-form-item>
        <el-form-item label="系统类型" prop="sys_type">
          <el-radio-group v-model="formData.sys_type" @change="changeFn">
            <el-radio :label="0">全部</el-radio>
            <el-radio :label="1">安卓</el-radio>
            <el-radio :label="2">苹果</el-radio>

          </el-radio-group>
        </el-form-item>
        <el-form-item label="更新包类型" prop="bag_type">
          <el-radio-group v-model="formData.bag_type">
            <el-radio :label="1">热更新包</el-radio>
            <el-radio :label="2" v-if="formData.sys_type!==2">安装包</el-radio>
          </el-radio-group>
        </el-form-item>


        <el-form-item label="安装包地址" prop="url">
          <el-input v-model="formData.url" clearable placeholder="请上传安装包"  readonly/>

          <upload-app
              @success="success"
              :show-progress="true"
              :bag_type="formData.bag_type"
          >
            <el-button type="primary"  style="margin-top: 10px">{{mode=='edit'?'重新上传':'上传'}}升级包</el-button>
          </upload-app>


        </el-form-item>


				<el-form-item label="排序" prop="sort">
					<div>
						<el-input-number v-model="formData.sort" :min="0" :max="9999" />
						<div class="form-tips">默认为0， 数值越大越排前</div>
					</div>
				</el-form-item>

			</el-form>
		</popup>
	</div>
</template>

<script lang="ts" setup name="updateEdit">
	import type { FormInstance } from 'element-plus'
	import Popup from '@/components/popup/index.vue'
	import { apiItemCateAdd, apiItemCateEdit, apiItemCateDetail } from '@/api/item_cate'
	import { apiLanguageAll } from '@/api/setting/language'
	import { timeFormat } from '@/utils/util'
	import feedback from '@/utils/feedback'
	import type { PropType } from 'vue'
  import {apiAppudateAdd, apiAppudateEdit} from "@/api/wgtupdate";
  import Upload from "@/views/template/component/upload.vue";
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
		return mode.value == 'edit' ? '编辑app升级包' : '上传app升级包'
	})

	const languages = reactive({
		list: [{
			id: '',
			name: '',
			symbol: ''
		}],
		symbol: ''
	})

	const active = ref(0);
	const lang = ref("");
	const lang_1 = ref("");//切换前一个
	let langs = reactive([]);

	// 表单数据
	const formData = reactive({
    id:'',
    url:'',
		title:'',
    version:'',
    version_num:'',
    sys_type:0,
    bag_type:1,
		sort: 0,

	})


	// 表单验证
	const formRules = reactive<any>({

    title: [{
			required: true,
			message: '请输入标题',
			trigger: ['blur']
		}],
    version: [{
      required: true,
      message: '请输入版本',
      trigger: ['blur']
    }],
    version_num: [{
      required: true,
      message: '请输入版本编号',
      trigger: ['blur']
    }],

    sys_type: [{
      required: true,
      message: '请选择系统类型',
      trigger: ['blur']
    }],
    bag_type: [{
      required: true,
      message: '请选择更新包类型',
      trigger: ['blur']
    }],
    url: [{
      required: true,
      message: '请上传安装包',
      trigger: ['blur']
    }],
		sort: [{
			required: true,
			message: '请输入排序',
			trigger: ['blur']
		}],

	})


	// 获取详情
	const setFormData = async (data : Record<any, any>) => {
		for (const key in formData) {
			if (data[key] != null && data[key] != undefined) {
				//@ts-ignore
				formData[key] = data[key]
			}
		}
		langs = data['langs'];
	}

	// 提交按钮
	const handleSubmit = async () => {
		await formRef.value?.validate()
		// //数组存储
		// let arr = {
		// 	'lang': lang.value,
		// 	'name': formData.name,
		// }
    //
		// //数组更新
		// let array = pushArr(langs, lang.value, arr);
		// langs = array;
    //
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
    //
		// //输入初始化
		// let arr2 = langs[langs_key];
		// Object.keys(arr2).forEach((key) => {
		// 	//@ts-ignore
		// 	formData[key] = arr2[key]
		// })
    //
		// formData.langs = langs;
		const data = { ...formData, }
		mode.value == 'edit'
			? await apiAppudateEdit(data)
			: await apiAppudateAdd(data)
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
		const data = await apiLanguageAll()
		languages.list = data;
		languages.symbol = data[0]['symbol'];
		lang.value = languages.symbol;
	}
	//数组替换，存在替换，不存在追加
	const pushArr = (arr : any, lang : string, params : any) => {
		let result = false;
		Object.keys(arr).forEach((key) => {
			if (arr[key]['lang'] == lang) {
				arr[key] = params;
				result = true;
			}
		})

		if (!result) {
			arr.push(params);
		}
		return arr;
	}
	//标签切换
	const handChange = async (data : string) => {
		let lang_last = lang_1.value;
		lang_1.value = data
		const index = languages.list.findIndex((item) => item.symbol === data);
		active.value = index;

		//数组存储
		if (lang_last != "") {
			let arr = {
				'lang': lang_last,
				'name': formData.name,
			}
			let array = pushArr(langs, lang_last, arr);
			langs = array;
		}
		//输入初始化
		let arr2 = {
			'lang': "",
			'name': "",
		}
		Object.keys(langs).forEach((key) => {
			if (langs[key]['lang'] == data) {
				arr2 = langs[key];
			}
		})

		if (lang_last != "") {
			Object.keys(arr2).forEach((key) => {
				//@ts-ignore
				formData[key] = arr2[key]
			})
		}
	}


	defineExpose({
		open,
		setFormData,
	})

	getData()

  // 添加
  const handleAdd = async () => {

  }

  const success = async (data:any) => {


    formData.url = data.data.url;

  }


  function changeFn(){
      if(formData.sys_type===2){
        formData.bag_type=1;
      }
  }
</script>
