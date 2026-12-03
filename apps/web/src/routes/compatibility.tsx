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
      <span className={`status ${info.getValue()}`}>
        <span className="dot" />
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
    <main>
      <section className="page-head">
        <h1>Compatibility</h1>
        <p className="lead">
          Homebrew moved Intel Macs to <a href="https://docs.brew.sh/Support-Tiers">Tier 3</a> in September 2026 and plans to stop running on them
          around September 2027.
        </p>
      </section>
      <div className="table-card">
        <table className="matrix">
          <thead>
            {table.getHeaderGroups().map((group) => (
              <tr key={group.id}>
                {group.headers.map((header) => {
                  const sorted = header.column.getIsSorted()
                  return (
                    <th key={header.id} aria-sort={sorted === 'asc' ? 'ascending' : sorted === 'desc' ? 'descending' : 'none'}>
                      <button type="button" onClick={header.column.getToggleSortingHandler()}>
                        <table.FlexRender header={header} />
                        <span className="sort" aria-hidden="true">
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
              <tr key={row.id}>
                {row.getAllCells().map((cell) => (
                  <td key={cell.id}>
                    <table.FlexRender cell={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}
