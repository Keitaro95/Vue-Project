<script setup lang="ts">
import { type Menu, MenusBar } from '~/components/molecules'

const router = useRouter()

const handleGoToProjectEntryPage = () => {
  router.push('/projects/entry')
}

const handleGoToProjectVoucherPage = () => {
  router.push('/projects/voucher')
}

const handleGoToOrderVoucherPage = () => {
  router.push('/order/voucher')
}

const handleGoToOrderChecklistPage = () => {
  router.push('/order/checklist')
}

const handleGoToLedgerSupplierPage = () => {
  router.push('/ledger/supplier')
}

const handleGoToInvoiceRequestListPage = () => {
  router.push('/invoice-request/list')
}

const handleGoToReceiptVoucherPage = () => {
  router.push('/receipt/voucher')
}

const handleGoToProductionCostPage = () => {
  router.push('/production-cost')
}

const handleGoToBtoBPlatformPage = () => {
  router.push('/btob-platform')
}

const handleGoToAccountingListPage = () => {
  router.push('/accounting-list')
}

const handleGoToInvoiceIndividualPage = () => {
  router.push('/invoice/individual')
}
const handleGoToInvoiceAggregatePage = () => {
  router.push('/invoice/aggregate')
}

const handleGoToMasterCustomerPage = () => {
  router.push('/master/customer')
}

const handleGoToMasterControlPage = () => {
  router.push('/master/control')
}

const handleGoToRequestInputPage = () => {
  router.push('/request-input')
}

const menus: Menu[] = [
  [
    {
      title: '案件管理',
      list: [
        { label: '案件入力', onClick: handleGoToProjectEntryPage },
        { label: '計数管理表' },
        { label: '担当者別得意先案件売上表' },
        { label: '案件区分別得意先案件売上表' },
        { label: '案件管理表（詳細）' },
        { label: '経理伝票', onClick: handleGoToProjectVoucherPage },
      ],
    },
    {
      title: '発注管理',
      list: [
        { label: '発注伝票', onClick: handleGoToOrderVoucherPage },
        { label: '発注チェックリスト', onClick: handleGoToOrderChecklistPage },
      ],
    },
    {
      title: '買掛管理',
      list: [
        { label: '仕入伝票' },
        { label: '仕入チェックリスト' },
        { label: '仕入リスト' },
        { label: '仕入先元帳', onClick: handleGoToLedgerSupplierPage },
        { label: '部署別仕入先実績表' },
      ],
    },
    {
      title: '売掛管理',
      list: [
        { label: '売上伝票' },
        { label: '売上チェックリスト' },
        { label: '請求依頼', onClick: handleGoToInvoiceRequestListPage },
        { label: '入金伝票', onClick: handleGoToReceiptVoucherPage },
        { label: '得意先元帳' },
      ],
    },
    {
      title: '制作管理',
      list: [
        { label: '作業コスト入力', onClick: handleGoToProductionCostPage },
        { label: '確定金額入力' },
        { label: '個人別制作実績表' },
        { label: '個人別売上明細表' },
        { label: '個人別作業内訳実績表' },
        { label: '部署別制作実績表' },
        { label: '作業時間集計' },
      ],
    },
    {
      title: '部門管理',
      list: [
        {
          label: '経理リスト（備考有）',
          onClick: handleGoToAccountingListPage,
        },
      ],
    },
    {
      title: '承認管理',
      list: [
        { label: '承認・フェーズ管理' },
        {
          label: '経理リスト（備考有）',
          onClick: handleGoToAccountingListPage,
        },
        { label: '仕入リスト（歩引有）' },
      ],
    },
    {
      title: '管理部',
      list: [
        {
          label: 'BtoBプラットフォーム請求書',
          onClick: handleGoToBtoBPlatformPage,
        },
        { label: '個別請求書', onClick: handleGoToInvoiceIndividualPage },
        { label: '合計請求管理' },
        { label: '個別請求書' },
        { label: '合計請求管理', onClick: handleGoToInvoiceAggregatePage },
        { label: '請求書発行履歴照会' },
        { label: '債権データ作成' },
        { label: '債権データチェックリスト' },
        {
          label: 'システム管理',
          list: [
            {
              label: 'マスタ保守',
              list: [
                { label: 'オフィス' },
                { label: '部門' },
                { label: '部署' },
                { label: '担当' },
                { label: '銀行名' },
                { label: '支店名' },
                { label: '仕入先区分１' },
                { label: '仕入先区分２' },
                { label: '得意先区分１' },
                { label: '得意先区分２' },
                { label: '商品区分１' },
                { label: '商品区分２' },
                { label: '得意先', onClick: handleGoToMasterCustomerPage },
                { label: '仕入先' },
                { label: '商品' },
                { label: '支払形態' },
                { label: '案件区分１' },
                { label: '案件区分２' },
                { label: '請求用名寄せ' },
                { label: '実績用名寄せ' },
              ],
            },
            {
              label: 'コントロールマスタ',
              onClick: handleGoToMasterControlPage,
            },
          ],
        },
      ],
    },
    {
      title: '取引先管理',
      list: [
        { label: '取引先申請入力', onClick: handleGoToRequestInputPage },
        { label: '取引先管理マスタ' },
      ],
    },
    {
      title: 'マスタ保守',
      list: [{ label: '案件管理' }, { label: '制作管理' }],
    },
  ],
]
</script>

<template>
  <MenusBar :height="28" :menus="menus" />
</template>

<style lang="scss" scoped></style>
