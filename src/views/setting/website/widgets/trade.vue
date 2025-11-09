<template>
	<div>
		<el-form ref="formRef" class="ls-form" label-position="top">
			<!-- <el-card shadow="never" class="!border-none">
				<div class="text-xl font-medium mb-[20px]">抢单配置</div>
				<el-form-item label="派单模式" prop="robot_model">
					<div class="w-80">
						<el-radio-group v-model="tradeData.robot_model">
							<el-radio :label="'1'">手动派单</el-radio>
							<el-radio :label="'2'">自动派单</el-radio>
						</el-radio-group>
						<div class="form-tips">用户如果加入<text class="font-bold text-danger">用户组、卡单</text>，则不受此规则限制，优先级：手动派单 > 卡单 > 用户组 > 自动派单"</div>
					</div>
				</el-form-item>
				<el-form-item label="自动派单匹配范围" prop="robot_range">
					<div class="w-80">
						<el-slider v-model="tradeData.robot_range" range :max="100" />
						<div class="form-tips">匹配范围：{{tradeData.robot_range[0]}}% -
							{{tradeData.robot_range[1]}}%，计算方式：用户余额 x （最小-最大 随机数）</div>
					</div>
				</el-form-item>
				<el-form-item label="自动派单用户最低余额" prop="withdraw_max">
					<div class="w-80">
						<el-input v-model.trim="tradeData.robot_range_min_money" placeholder="请输入自动派单用户最低余额"></el-input>
						<div class="form-tips">请确保余额不能过低，自动匹配订单佣金低于0.01将会自动进入手动派单模式</div>
					</div>
				</el-form-item>
			</el-card> -->
			<el-card shadow="never" class="!border-none mt-4">
				<div class="text-xl font-medium mb-[20px]">资金配置</div>
				<el-form-item label="资金释放时间(小时)" prop="release_time">
					<div class="w-80">
						<el-input type="number" v-model.trim="tradeData.release_time"
							placeholder="请输入资金释放时间(小时)"></el-input>
					</div>
				</el-form-item>
			</el-card>
			<el-card shadow="never" class="!border-none mt-4">
				<div class="text-xl font-medium mb-[20px]">提现配置</div>
				<el-form-item label="每日提现次数" prop="withdraw_num">
					<div class="w-80">
						<el-input type="number" v-model.trim="tradeData.withdraw_num"
							placeholder="请输入每日提现次数"></el-input>
					</div>
				</el-form-item>
				<el-form-item label="最低提现金额" prop="withdraw_num">
					<div class="w-80">
						<el-input type="number" v-model.trim="tradeData.withdraw_min"
							placeholder="请输入最低提现金额"></el-input>
					</div>
				</el-form-item>
				<el-form-item label="最大提现金额" prop="withdraw_max">
					<div class="w-80">
						<el-input type="number" v-model.trim="tradeData.withdraw_max"
							placeholder="请输入最大提现金额"></el-input>
					</div>
				</el-form-item>
				<el-form-item label="手续费(%)" prop="charge">
					<div class="w-80">
						<el-input type="number" v-model.trim="tradeData.charge" placeholder="请输入手续费(%)"></el-input>
					</div>
				</el-form-item>
				<el-form-item label="强制实名" prop="need_realname">
					<div>
						<el-switch v-model="tradeData.need_realname" active-value="1" inactive-value="0" />
						<span class="mt-1 ml-2">
							{{ tradeData.need_realname == 1 ? '开启' : '关闭' }}
						</span>

						<div class="form-tips">开启后，需要实名认证通过才可提现</div>
					</div>
				</el-form-item>
				<!-- <el-form-item label="完成量化" prop="need_lh">
					<div>
						<el-switch v-model="tradeData.need_lh" active-value="1" inactive-value="0" />
						<span class="mt-1 ml-2">
							{{ tradeData.need_lh==1 ? '开启' : '关闭' }}
						</span>

						<div class="form-tips">开启后，需完成量化才可提现</div>
					</div>
				</el-form-item> -->
			</el-card>
			<el-card shadow="never" class="!border-none mt-4">
				<div class="text-xl font-medium mb-[20px]">充值配置</div>
				<el-form-item label="最低充值金额" prop="recharge_min">
					<div class="w-80">
						<el-input type="number" v-model.trim="tradeData.recharge_min"
							placeholder="请输入最低充值金额"></el-input>
					</div>
				</el-form-item>
				<el-form-item label="常用充值金额" prop="withdraw_total_invest">
					<div class="w-80">
						<el-input :rows="6" type="textarea" v-model.trim="tradeData.common_money"
							placeholder="请输入常用充值金额"></el-input>
						<div class="form-tips">多个使用换行隔开</div>
					</div>
				</el-form-item>
				<el-form-item label="强制绑定提现账户" prop="need_bing_wallet">
					<div>
						<el-switch v-model="tradeData.need_bing_wallet" active-value="1" inactive-value="0" />
						<span class="mt-1 ml-2">
							{{ tradeData.need_bing_wallet == 1 ? '开启' : '关闭' }}
						</span>

						<div class="form-tips">开启后，需要绑定提现账户才可充值</div>
					</div>
				</el-form-item>

			</el-card>
			<el-card  shadow="never" class="!border-none mt-4">
				<div class="text-xl font-medium mb-[20px]">充值返现设置</div>
				<div v-for="(items, index) in tradeData.firth_recharge" :key="index" class="mb-4 p-6">
					<el-form-item label="充值金额" prop="withdraw_total_invest">
						<div class="w-80">
							<el-input type="number" v-model.trim="items.recharge_money"
								placeholder="请输入充值金额"></el-input>
						</div>
					</el-form-item>
					<el-form-item label="赠送金额" prop="withdraw_total_invest">
						<div class="w-80">
							<el-input type="number" v-model.trim="items.money" placeholder="请输入满足赠送金额"></el-input>
						</div>
					</el-form-item>

					<el-form-item label="开始时间" prop="withdraw_total_invest">
						<div class="w-80">
							<el-date-picker v-model="items.start_time" type="datetime" placeholder="请选择开始时间" />
						</div>
					</el-form-item>
					<el-form-item label="结束时间" prop="withdraw_total_invest">
						<div class="w-80">
							<el-date-picker v-model="items.end_time" type="datetime" placeholder="请选择结束时间" />
						</div>
					</el-form-item>
					<el-form-item label="开启状态" prop="need_bing_wallet">
					<div>
						<el-switch v-model="items.is_show" active-value="1" inactive-value="0" />
						<span class="mt-1 ml-2">
							{{ items.is_show == 1 ? '开启' : '关闭' }}
						</span>
					</div>
				</el-form-item>
				<div style="width: 100%;height: 1px;background-color: #ccc;"></div>
				</div>
				<!-- <el-button type="primary" @click="reward">新增首充奖励</el-button> -->
			</el-card>
			<el-card shadow="never" class="!border-none mt-4">
				<div class="text-xl font-medium mb-[20px]">转账配置</div>
				<el-form-item label="最低转账金额" prop="transfer_min">
					<div class="w-80">
						<el-input type="number" v-model.trim="tradeData.transfer_min"
							placeholder="请输入最低转账金额"></el-input>
					</div>
				</el-form-item>
				<el-form-item label="最大转账金额" prop="transfer_max">
					<div class="w-80">
						<el-input type="number" v-model.trim="tradeData.transfer_max"
							placeholder="请输入最大转账金额"></el-input>
					</div>
				</el-form-item>
			</el-card>
			<el-card shadow="never" class="!border-none mt-4">
				<div class="text-xl font-medium mb-[20px]">储蓄金配置</div>
				<el-form-item label="日利率(%)" prop="savings_rate">
					<div class="w-80">
						<el-input type="number" v-model.trim="tradeData.savings_rate"
							placeholder="请输入储蓄金日利率"></el-input>
					</div>
				</el-form-item>
				<el-form-item label="最低申购金额" prop="savings_sub_min">
					<div class="w-80">
						<el-input type="number" v-model.trim="tradeData.savings_sub_min"
							placeholder="请输入储蓄金最低申购金额"></el-input>
					</div>
				</el-form-item>
				<el-form-item label="最低赎回金额" prop="savings_red_min">
					<div class="w-80">
						<el-input type="number" v-model.trim="tradeData.savings_red_min"
							placeholder="请输入储蓄金最低赎回金额"></el-input>
					</div>
				</el-form-item>
			</el-card>
		</el-form>

		<footer-btns v-perms="['setting.web.web_setting/setWebsite']">
			<el-button type="primary" @click="handleSubmit">保存</el-button>
		</footer-btns>
	</div>
</template>

<script lang="ts" setup name="dictType">
import { isEmpty } from 'lodash-es';
import { getWebsiteProject, setWebsiteProject } from '@/api/setting/website'

const name = ref('trade')

// 表单数据
const tradeData = reactive({
	robot_model: "1",
	robot_range: [0, 0],
	robot_range_min_money: 100,
	withdraw_num: "",
	withdraw_min: "",
	withdraw_max: '',
	common_money: '',
	recharge_min: '',
	release_time: 0,
	need_realname: 0,
	need_lh: 0,
	need_bing_wallet: 0,
	transfer_min: 0,
	transfer_max: 0,
	savings_rate: 0,
	savings_sub_min: 0,
	savings_red_min: 0,
	charge: 0,
	firth_recharge: [],
})

const reward = () => {
	tradeData.firth_recharge.push({
		recharge_money: 0,
		money: '',
		is_show: 0,
		start_time: '',
		end_time: '',
		id: tradeData.firth_recharge.length + 1,
	})
}
const handleSubmit = async () => {
	await setWebsiteProject({ name: name.value, content: tradeData })
	getData()
}

const getData = async () => {
	const data = await getWebsiteProject({ name: name.value })
	if (!isEmpty(data.data)) {
		for (const key in tradeData) {
			if (data.data[key] != null && data.data[key] != undefined) {
				//@ts-ignore
				tradeData[key] = data.data[key]
			}
		}
	}
}

getData()
</script>

<style lang="scss" scoped>
	.p-6{
	    width: 20%;
	    float: left;
	}
	
</style>