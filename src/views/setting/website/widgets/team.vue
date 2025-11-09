<template>
	<div>
		<el-card class="!border-none" shadow="never">
			<el-alert type="warning" title="请确保等级ID与团队下级投资分红代数按顺序升序排列" :closable="false" show-icon />
		</el-card>
		<el-card shadow="never" class="!border-none  mt-4 max-w-[630px]">
			<draggable class="draggable" v-model="teamData.list" animation="300" draggable="false">
				<template v-slot:item="{ element: item, index }">
					<del-wrap class="max-w-[600px]" :key="index" @close="handleDelete(index)">
						<div class="bg-fill-light flex items-center w-full p-4 mb-4 cursor-move">
							<div class="ml-3 flex-1">
								<div class="mt-3">
									<div class="mb-2">* 等级ID</div>
									<el-input type="number" disabled v-model="item.id" placeholder="请输入等级ID" />
								</div>
								<div class="mt-3">
									<div class="mb-2">* 等级名称</div>
									<el-input v-model="item.level_name" placeholder="请输入等级名称" />
								</div>
								<div class="mt-3">
									<div class="mb-2">* 团队累积投资额</div>
									<el-input type="number" :disabled="item.id == 1" v-model="item.item_total_invest"
										placeholder="请输入累积投资金额" />
								</div>
								<div class="mt-3">
									<div class="mb-2">* 直推有效人数</div>
									<el-input type="number" :disabled="item.id == 1" v-model="item.item_num"
										placeholder="请输入直推有效人数" />
								</div>
								<div class="mt-3">
									<div class="mb-2">* 团队总有效人数</div>
									<el-input type="number" :disabled="item.id == 1" v-model="item.item_total_num"
										placeholder="请输入团队总有效人数" />
								</div>
								<div class="mt-3">
									<div class="mb-2">* 奖励团队长金额</div>
									<el-input type="number" :disabled="item.id == 1" v-model="item.reward"
										placeholder="请输入奖励团队长金额" />
								</div>

								<div class="mt-3">
									<div class="mb-2">* 团队下级投资分红</div>
									<draggable class="draggable" v-model="item.rewardList" animation="300"
										draggable="false">
										<template v-slot:item="{ element: item2, index2 }">
											<del-wrap class="max-w-[600px]" :key="index2" @close="handleDelete2(index,index2)">
												<div
													class="bg-[#ECECEC] flex items-center w-full px-4 py-2 mb-4 cursor-move">
													<div class="ml-3 flex-1">
														<div class="mb-3">
															<div class="mb-2">* 代数</div>
															<el-input type="number" disabled v-model="item2.level"
																placeholder="请输入代数" />
														</div>
														<div class="">
															<div class="mb-2">* 分红比例（%）</div>
															<el-input type="number" v-model="item2.rate"
																placeholder="请输入奖励比例" />
														</div>
													</div>
												</div>
											</del-wrap>
										</template>
									</draggable>
									<div class="ml-8">
										<el-button type="primary" @click="handleAdd2(index)">添加</el-button>
									</div>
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
	import feedback from '@/utils/feedback'
	// 表单数据
	const teamData = reactive({
		list: [],
		name: 'team'
	})
	const handleAdd = () => {
		teamData.list.push({
			id: teamData.list.length + 1,
			level_name: '',
			item_total_invest: 0,
			item_num: 0,
			item_total_num: 0,
			team_id: 0,
			reward: 0,
			rewardList: []
		})
	}
	const handleAdd2 = (index : number) => {
		teamData.list[index].rewardList.push({
			level: teamData.list[index].rewardList.length + 1,
			rate: 0,
		})
	}
	const handleDelete = (index : number) => {
		if (index == 0) return feedback.msgError('禁止删除')
		teamData.list.splice(index, 1)
		for (const key in teamData.list) {
			teamData.list[key]['level'] = parseInt(key) + 1
		}
	}
	
	const handleDelete2 = (index : number,index2 : number) => {
		teamData.list[index].rewardList.splice(index2, 1)
	}
	
	const handleSubmit = async () => {
		await setWebsiteProject({ name: teamData.name, content: teamData })
		getData()
	}

	const getData = async () => {
		const data = await getWebsiteProject({ name: teamData.name })
		if (!isEmpty(data.data)) {
			for (const key in teamData) {
				if (data.data[key] != null && data.data[key] != undefined) {
					//@ts-ignore
					teamData[key] = data.data[key]
				}
			}
		}
	}

	getData()
</script>

<style lang="scss" scoped></style>