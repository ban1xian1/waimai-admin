<template>
	<div class="pr-10">
		系统时间：{{date}}
	</div>
</template>

<script setup lang="ts">
	import useAppStore from '@/stores/modules/app'
	import { timeFormat } from '@/utils/util'
	const appStore = useAppStore()
	const date = ref('')
	const getTimer = async () => {
		date.value = appStore.config.server_date
		setInterval(() => {
			let serverDateTime = new Date(date.value)
			serverDateTime.setSeconds(serverDateTime.getSeconds() + 1)
			date.value = timeFormat(new Date(serverDateTime).getTime(), 'yyyy-mm-dd hh:MM:ss');
		}, 1000)
	}
	getTimer()
</script>