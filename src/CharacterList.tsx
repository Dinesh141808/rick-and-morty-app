import { useQuery } from '@tanstack/react-query';
import { useNavigate, useSearch } from '@tanstack/react-router';
import { useState } from 'react';
import { fetchCharacters } from './api';
import type { PaginatedCharacters } from './api';
import { useReactTable, getCoreRowModel } from '@tanstack/react-table';
import type { ColumnDef } from '@tanstack/react-table';

const columns: ColumnDef<any>[] = [
  { accessorKey: 'id', header: 'ID' },
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'status', header: 'Status' },
  { accessorKey: 'species', header: 'Species' },
  { accessorKey: 'gender', header: 'Gender' },
  { accessorKey: 'image', header: 'Image' },
];

export default function CharacterList() {
  const navigate = useNavigate();
  const search = useSearch({ from: '/' });
  const page = Number(search.page) || 1;
  const [refreshIndex, setRefreshIndex] = useState(0);

  const { data, isLoading, error, refetch } = useQuery<PaginatedCharacters>({
    queryKey: ['characters', page, refreshIndex],
    queryFn: () => fetchCharacters(page),
  });

  const table = useReactTable({
    data: data?.results ?? [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const handleRowClick = (row: any) => {
    navigate({ to: `/character/${row.original.id}` });
  };

  const handleRefresh = () => {
    setRefreshIndex((i) => i + 1);
    refetch();
  };

  const handlePageChange = (newPage: number) => {
    navigate({ to: '/', search: { page: newPage } });
  };

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {(error as Error).message}</div>;

  return (
    <div>
      <h1>Rick & Morty Characters</h1>
      <button onClick={handleRefresh}>Refresh</button>
      <table>
        <thead>
          <tr>
            {columns.map((col, index) => (
              <th key={index}>{typeof col.header === 'string' ? col.header : ''}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} onClick={() => handleRowClick(row)} style={{ cursor: 'pointer' }}>
              {row.getVisibleCells().map((cell) => (
                <td>
                  {cell.column.id === 'image' ? <img src={cell.getValue() as string} style={{height: 50, width: 50, borderRadius: "8px"}} alt={cell.getValue() as string} width={200} /> : cell.getValue() as string}
                </td>                
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        <button disabled={page === 1} onClick={() => handlePageChange(page - 1)}>
          Previous
        </button>
        <span> Page {page} of {data?.info?.pages ?? '?'} </span>
        <button disabled={!data?.info?.next} onClick={() => handlePageChange(page + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}
