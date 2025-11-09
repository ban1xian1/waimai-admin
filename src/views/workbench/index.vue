<template>
    <div class="workbench">
        <div class="lg:flex">
            <el-card class="!border-none mb-4 flex-1" shadow="never">
                <template #header>
                    <div>
                        <span class="card-title">今日数据</span>
                        <span class="text-tx-secondary text-xs ml-4">
                            更新时间：{{ workbenchData.report.time }}
                        </span>
                    </div>
                </template>

<!--                <div class="flex flex-wrap">
                    <div class="w-1/2 md:w-1/5 mb-4">
                        <div class="leading-10">当前活动人数</div>
                        <div class="text-6xl">
                            {{ workbenchData.report.today.user_online_count }}
                        </div>
                    </div>
                    <div class="w-1/2 md:w-1/5 mb-4">
                        <div class="leading-10">今日投票数</div>
                        <div class="text-6xl">{{ workbenchData.report.today.user_money_sum }}</div>
                    </div>
                    <div class="w-1/2 md:w-1/5 mb-4">
                        <div class="leading-10">今日投票IP数量</div>
                        <div class="text-6xl">
                            {{ workbenchData.report.today.user_money_frozen_sum }}
                        </div>
                    </div>

                </div>-->
            </el-card>
        </div>
<!--        <div class="md:flex">
            <el-card class="flex-1 !border-none md:mr-4 mb-4" shadow="never">
                <template #header>
                    <span>投票趋势图</span>
                </template>
                <div>
                    <v-charts
                        style="height: 350px"
                        :option="workbenchData.visitorOption"
                        :autoresize="true"
                    />
                </div>
            </el-card>
        </div>-->
    </div>
</template>

<script lang="ts" setup name="workbench">
import { getWorkbench } from '@/api/app'
import vCharts from 'vue-echarts'
import {dateEquals} from "element-plus";
// 表单数据
const workbenchData: any = reactive({
    version: {
        version: '', // 版本号
        website: '', // 官网
        based: '',
        channel: {
            gitee: '',
            website: ''
        }
    },
    support: [],
    report: {
        totoal: {
            recharge_sum: 0,
            withdraw_sum: 0
        },
        today: {
            recharge_sum: 0,
            withdraw_sum: 0
        },
        yes: {
            recharge_sum: 0,
            withdraw_sum: 0
        }
    }, // 今日数据
    menu: [], // 常用功能
    visitor: [], // 注册量
    article: [], // 文章阅读量

    visitorOption: {
        xAxis: {
            type: 'category',
            data: [0]
        },
        yAxis: {
            type: 'value'
        },
        legend: {
            data: ['投票量']
        },
        itemStyle: {
            // 点的颜色。
            color: 'red'
        },
        tooltip: {
            trigger: 'axis'
        },
        series: [
            {
                name: '投票量',
                data: [0],
                type: 'line',
                smooth: true
            }
        ]
    }
})

// 获取工作台主页数据
const getData = () => {
    getWorkbench()
        .then((res: any) => {
            workbenchData.version = res.version
            workbenchData.report = res.report
            workbenchData.menu = res.menu
            workbenchData.visitor = res.visitor
            workbenchData.support = res.support

            // 清空echarts 数据
            workbenchData.visitorOption.xAxis.data = []
            workbenchData.visitorOption.series[0].data = []

            // 写入从后台拿来的数据
            res.visitor.date.reverse().forEach((item: any) => {
                workbenchData.visitorOption.xAxis.data.push(item)
            })
            res.visitor.list[0].data.forEach((item: any) => {
                workbenchData.visitorOption.series[0].data.push(item)
            })
        })
        .catch((err: any) => {
            console.log('err', err)
        })
}

onMounted(() => {
    //getData()

})
</script>

<style lang="scss" scoped></style>
