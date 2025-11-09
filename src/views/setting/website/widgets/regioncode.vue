<template>
	<div>
		<el-card shadow="never" class="!border-none">
			<draggable class="draggable" v-model="regioncodeData.list" animation="300">
				<template v-slot:item="{ element: item, index }">
					<del-wrap class="max-w-[600px]" :key="index" @close="handleDelete(index)">
						<div class="bg-fill-light flex items-center w-full p-4 mb-4 cursor-move">
							<div class="ml-3 flex-1">
								<div class="flex items-center">
									<div class="w-[60px]">* 名称</div>
									<el-input v-model="item.name" placeholder="请输入名称" />
								</div>
								<div class="flex items-center mt-3">
									<div class="w-[60px]">* 区号</div>
									<el-input v-model="item.code" placeholder="请输入区号" />
								</div>
								<div class="flex items-center mt-3">
									<div class="w-[60px]">* Logo</div>
									<material-picker v-model="item.logo" :limit="1" />
								</div>
							</div>
						</div>
					</del-wrap>
				</template>
			</draggable>
			<div>
				<el-button type="primary" @click="handleAdd">添加</el-button>
			</div>
		</el-card>

		<footer-btns v-perms="['setting.web.web_setting/setWebsite']">
			<el-button type="primary" @click="handleSubmit">保存</el-button>
		</footer-btns>
	</div>
</template>

<script lang="ts" setup name="dictType">
	import { isEmpty } from 'lodash-es';
	import { getWebsiteProject, setWebsiteProject } from '@/api/setting/website'
	import Draggable from 'vuedraggable'
	// 表单数据
	const regioncodeData = reactive({
		list: [],
		name: 'regioncode'
	})
	const handleAdd = () => {
		regioncodeData.list.push({
			name: '',
			logo: '',
			code: ''
		})
	}
	const handleDelete = (index : number) => {
		regioncodeData.list.splice(index, 1)
	}
	const handleSubmit = async () => {
		await setWebsiteProject({ name: regioncodeData.name, content: regioncodeData.list })
		getData()
	}

	const getData = async () => {
		const data = await getWebsiteProject({ name: regioncodeData.name })
		if (!isEmpty(data.data)) regioncodeData.list = data.data;
	}

	getData()
</script>

<style lang="scss" scoped></style>