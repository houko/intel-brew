import { createFileRoute } from '@tanstack/react-router'
import {
  createColumnHelper,
  createSortedRowModel,
  rowSortingFeature,
  sortFn_basic,
  tableFeatures,
  useTable,
} from '@tanstack/react-table'

export const Route = createFileRoute('/compatibility')({
  head: () => ({ meta: [{ title: 'Compatibility · intel-brew' }] }),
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
  'no-intel': 'macOS has no Intel build',
}

const statusStyle: Record<Status, { text: string; dot: string }> = {
  supported: { text: 'text-ok', dot: 'bg-ok shadow-[0_0_8px_var(--color-ok)]' },
  refused: { text: 'text-muted', dot: 'bg-bad' },
  'no-intel': { text: 'text-muted', dot: 'bg-dim' },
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
  helper.accessor('tier', { header: 'Homebrew support', sortFn: 'basic' }),
  helper.accessor('status', {
    header: 'intel-brew',
    sortFn: 'basic',
    cell: (info) => (
      <span className={`inline-flex items-center gap-2 ${statusStyle[info.getValue()].text}`}>
        <span className={`size-1.75 flex-none rounded-full ${statusStyle[info.getValue()].dot}`} />
        {statusLabel[info.getValue()]}
      </span>
    ),
  }),
  helper.accessor('ci', {
    header: 'Tested in CI',
    sortFn: 'basic',
    cell: (info) => (info.getValue() ? '✓ Every push and weekly' : ''),
  }),
])

function Compatibility() {
  const table = useTable({ features, columns, data: releases })

  return (
    <>
      <section className="pt-18 pb-10">
        <h1 className="mb-4 text-[clamp(2.2rem,5vw,3.4rem)] leading-[1.05] font-bold tracking-[-0.04em]">Compatibility</h1>
        <p className="max-w-xl text-[clamp(1.05rem,2vw,1.25rem)] text-muted">
          Homebrew moved Intel Macs to{' '}
          <a className="text-brew" href="https://docs.brew.sh/Support-Tiers">
            Tier 3
          </a>{' '}
          in September 2026 and plans to stop running on them around September 2027.
        </p>
      </section>
      <div className="overflow-x-auto rounded-2xl border border-white/14 bg-surface/70">
        <table className="w-full border-collapse text-[0.925rem]">
          <thead className="bg-white/2.5">
            {table.getHeaderGroups().map((group) => (
              <tr key={group.id}>
                {group.headers.map((header) => {
                  const sorted = header.column.getIsSorted()
                  return (
                    <th
                      key={header.id}
                      aria-sort={sorted === 'asc' ? 'ascending' : sorted === 'desc' ? 'descending' : 'none'}
                      className="border-b border-white/14 p-0 text-left text-[0.8rem] font-semibold tracking-[0.06em] whitespace-nowrap text-muted uppercase max-sm:[&:is(:nth-child(2),:nth-child(4))]:hidden"
                    >
                      <button
                        type="button"
                        onClick={header.column.getToggleSortingHandler()}
                        className="flex w-full cursor-pointer gap-1.5 px-5 py-3.5 max-sm:px-4 uppercase hover:text-fg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brew"
                      >
                        <table.FlexRender header={header} />
                        <span className="text-brew" aria-hidden="true">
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
              <tr key={row.id} className="border-b border-white/8 last:border-0 hover:bg-white/2 [&>td:first-child]:font-semibold">
                {row.getAllCells().map((cell) => (
                  <td key={cell.id} className="px-5 py-4 whitespace-nowrap max-sm:px-4 max-sm:whitespace-normal max-sm:[&:is(:nth-child(2),:nth-child(4))]:hidden">
                    <table.FlexRender cell={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
