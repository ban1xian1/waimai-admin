<template>
	<div>
		<el-card shadow="never" class="!border-none">
			<draggable class="draggable" v-model="distributeData.list" animation="300">
				<template v-slot:item="{ element: item, index }">
					<del-wrap class="max-w-[600px]" :key="index" @close="handleDelete(index)">
						<div class="bg-fill-light flex items-center w-full p-4 mb-4 cursor-move">
							<div class="ml-3 flex-1">
								<div class="">
									<div class="mb-2">* 分销等级</div>
									<el-input type="number" disabled v-model="item.level" placeholder="请输入等级" />
								</div>
								<!-- <div class="">
									<div class="mt-3">* 下级充值奖励（%）</div>
									<el-input type="number" v-model="item.recharge_rate" placeholder="请输入下级充值奖励" />
								</div> -->
								<!-- <div class="">
									<div class="mt-3">* 下级量化收益奖励（%）</div>
									<el-input type="number" v-model="item.income_rate" placeholder="请输入下级收益奖励" />
								</div> -->
								<div class="mt-3">
									<div class="mb-2">* 下级投资奖励（%）</div>
									<el-input type="number" v-model="item.item_rate" placeholder="请输入下级投资奖励" />
								</div>
							</div>
						</div>
					</del-wrap>
				</template>
			</draggable> 
			<!-- <div>
				<el-button type="primary" @click="handleAdd">添加</el-button>
			</div> -->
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
	import feedback from '@/utils/feedback'
	// 表单数据
	const distributeData = reactive({
		list: [],
		name: 'distribute'
	})
	const handleAdd = () => {
		distributeData.list.push({
			level: distributeData.list.length + 1,
			// recharge_rate: '',
			// income_rate: '',
			// logo:''
			item_rate:''
		})
	}
	const handleDelete = (index : number) => {
		return feedback.msgError('禁止删除')
		// distributeData.list.splice(index, 1)
		// for (const key in distributeData.list) {
		// 	distributeData.list[key]['level'] = parseInt(key) + 1
		// }
	}
	const handleSubmit = async () => {
		await setWebsiteProject({ name: distributeData.name, content: distributeData.list })
		getData()
	}

	const getData = async () => {
		const data = await getWebsiteProject({ name: distributeData.name })
		if (!isEmpty(data.data)) distributeData.list = data.data;
	}

	getData()
</script>

<style lang="scss" scoped></style>