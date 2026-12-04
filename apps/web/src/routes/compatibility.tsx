import { createFileRoute } from '@tanstack/react-router'
import { SiteFooter, SiteHeader } from '../components/SiteChrome'
import { pageHead } from '../lib/seo'
import {
  createColumnHelper,
  createSortedRowModel,
  rowSortingFeature,
  sortFn_basic,
  tableFeatures,
  useTable,
} from '@tanstack/react-table'

export const Route = createFileRoute('/compatibility')({
  head: () =>
    pageHead({
      title: 'Compatibility · intel-brew',
      description: 'Which macOS versions intel-brew installs Homebrew on: Big Sur 11 through Tahoe 26 on x86_64 (Intel Macs and Hackintosh), and which are tested in CI.',
      path: 'compatibility/',
    }),
  component: Compatibility,
})

type Status = 'supported' | 'refused' | 'no-intel'

type Release = {
  name: string
  version: string
  order: number
  tier: string
  status: Status
  ci: boolean
}

const releases: Release[] = [
  { name: 'Golden Gate', version: '27', order: 27, tier: 'n/a', status: 'no-intel', ci: false },
  { name: 'Tahoe', version: '26', order: 26, tier: 'Tier 3', status: 'supported', ci: false },
  { name: 'Sequoia', version: '15', order: 15, tier: 'Tier 3', status: 'supported', ci: true },
  { name: 'Sonoma', version: '14', order: 14, tier: 'Tier 3', status: 'supported', ci: false },
  { name: 'Ventura', version: '13', order: 13, tier: 'Tier 3', status: 'supported', ci: false },
  { name: 'Monterey', version: '12', order: 12, tier: 'Tier 3', status: 'supported', ci: false },
  { name: 'Big Sur', version: '11', order: 11, tier: 'Tier 3', status: 'supported', ci: false },
  { name: 'Catalina and older', version: '≤ 10.15', order: 10, tier: 'Unsupported', status: 'refused', ci: false },
]

const statusLabel: Record<Status, string> = {
  supported: 'Installs',
  refused: 'Refused by the script',
  'no-intel': 'No x86_64 build of macOS',
}

const statusColor: Record<Status, string> = {
  supported: 'text-[#7FD18B]',
  refused: 'text-[#F2685A]',
  'no-intel': 'text-[#8E8A83]',
}

const features = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: { basic: sortFn_basic },
})

const helper = createColumnHelper<typeof features, Release>()

const columns = helper.columns([
  helper.accessor('order', {
    header: 'macOS',
    sortFn: 'basic',
    cell: (info) => `${info.row.original.name} ${info.row.original.version}`,
  }),
  helper.accessor('tier', { header: 'Homebrew', sortFn: 'basic' }),
  helper.accessor('status', {
    header: 'intel-brew',
    sortFn: 'basic',
    cell: (info) => <span className={statusColor[info.getValue()]}>{statusLabel[info.getValue()]}</span>,
  }),
  helper.accessor('ci', {
    header: 'CI',
    sortFn: 'basic',
    cell: (info) => (info.getValue() ? 'Every push and weekly' : ''),
  }),
])

function Compatibility() {
  const table = useTable({ features, columns, data: releases })

  return (
    <>
      <SiteHeader />
      <section className="mx-auto flex max-w-[820px] flex-col gap-8 px-7 pt-16 pb-[120px]">
        <div className="flex flex-col items-center gap-3.5 text-center">
          <span className="font-mono text-[13px] text-[#6E6A64]">
            <span className="text-[var(--accent)]">//</span> compatibility
          </span>
          <h1 className="text-[clamp(30px,5vw,40px)] leading-[1.2] font-bold tracking-[-0.03em]">
            Which macOS? <span className="text-[#8E8A83]">Big Sur and later.</span>
          </h1>
          <p className="max-w-[560px] text-[15px] leading-[1.75] text-[#8E8A83]">
            Homebrew moved x86_64 macOS to{' '}
            <a className="text-[#F2EFE9] underline decoration-white/20 underline-offset-4 hover:decoration-[var(--accent)]" href="https://docs.brew.sh/Support-Tiers">
              Tier 3
            </a>{' '}
            in September 2026 and plans to stop running on it around September 2027.
          </p>
        </div>
        <div className="overflow-x-auto rounded-[14px] border border-white/[0.08] bg-[#121110]">
          <table className="w-full border-collapse text-[15px]">
            <thead>
              {table.getHeaderGroups().map((group) => (
                <tr key={group.id} className="border-b border-white/10">
                  {group.headers.map((header) => {
                    const sorted = header.column.getIsSorted()
                    return (
                      <th
                        key={header.id}
                        aria-sort={sorted === 'asc' ? 'ascending' : sorted === 'desc' ? 'descending' : 'none'}
                        className="p-0 text-left font-mono text-xs font-normal whitespace-nowrap text-[#6E6A64] max-sm:[&:is(:nth-child(2),:nth-child(4))]:hidden"
                      >
                        <button
                          type="button"
                          onClick={header.column.getToggleSortingHandler()}
                          className="flex min-h-11 w-full cursor-pointer items-center gap-1.5 px-5 hover:text-[#F2EFE9] max-sm:px-4"
                        >
                          <table.FlexRender header={header} />
                          <span className="text-[var(--accent)]" aria-hidden="true">
                            {sorted === 'asc' ? '↑' : sorted === 'desc' ? '↓' : ''}
                          </span>
                        </button>
                      </th>
                    )
                  })}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="border-b border-white/[0.06] last:border-0">
                  {row.getAllCells().map((cell) => (
                    <td
                      key={cell.id}
                      className="px-5 py-4 whitespace-nowrap text-[#CFCAC2] first:font-medium first:text-[#F2EFE9] max-sm:px-4 max-sm:whitespace-normal max-sm:[&:is(:nth-child(2),:nth-child(4))]:hidden"
                    >
                      <table.FlexRender cell={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <SiteFooter />
    </>
  )
}
