import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

const DataTable = <T,>({
  bodyCellClassName,
  bodyRowClassName,
  headerCellClassName,
  headerRowClassName,
  tableClassName,
  columns,
  data,
  rowKey,
}: DataTableProps<T>) => {
  return (
    <Table className={cn(tableClassName)}>
      <TableHeader>
        <TableRow
          className={cn("hover:bg-transparent bg-white/5", headerRowClassName)}
        >
          {columns.map((column, i) => (
            <TableHead
              key={i}
              className={cn(
                "text-purple-100 py-4 first:pl-5 last:pr-5",
                headerCellClassName
              )}
            >
              {column.header}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((row, rowIndex) => (
          <TableRow
            key={rowKey(row, rowIndex)}
            className={cn(
              "hover:bg-white/10 overflow-hidden rounded-lg border border-b border-purple-100/5 relative",
              bodyRowClassName
            )}
          >
            {columns.map((column, i) => (
              <TableCell
                key={i}
                className={cn(
                  "text-purple-100 py-4 first:pl-5 last:pr-5",
                  bodyCellClassName
                )}
              >
                {column.cell(row, rowIndex)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default DataTable;
