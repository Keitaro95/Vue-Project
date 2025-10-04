<script setup lang="ts">
import type { Menu } from '~/components/molecules'

const router = useRouter()

const handleGoToProjectEntryPage = () => {
  router.push('/projects/entry')
}

const handleGoToOrderVoucherPage = () => {
  router.push('/order/voucher')
}

const handleGoToInvoiceRequestListPage = () => {
  router.push('/invoice-request/list')
}

const handleGoToProductionCostPage = () => {
  router.push('/production-cost')
}

const menus: Menu[] = [
  [
    { title: '案件入力', onClick: handleGoToProjectEntryPage },
    { title: '発注伝票', onClick: handleGoToOrderVoucherPage },
    { title: '仕入リスト', onClick: () => alert('仕入リスト') },
    { title: '作業入力', onClick: handleGoToProductionCostPage },
    { title: '売上伝票', onClick: () => alert('売上伝票') },
    { title: '請求依頼', onClick: handleGoToInvoiceRequestListPage },
    { title: '経理伝票', onClick: () => alert('経理伝票') },
  ],
]
</script>

<template>
  <div class="o-module-bar">
    <Button v-for="(menu, index) in menus[0]" :key="index" color="navy" @click="menu.onClick">
      {{ menu.title }}
    </Button>
  </div>
</template>

<style lang="scss" scoped>
.o-module-bar {
  padding: 24px;
  color: rgb(0 26 120);
}
</style>
