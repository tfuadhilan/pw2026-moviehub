"use client";
import { useEffect, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, RefreshCw, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { kelasInput } from "@/components/ui/isian";
import { PER_HALAMAN } from "@/lib/tabel";

// Ubah satu nilai di alamat. Selain ganti halaman, tabel kembali ke halaman pertama.
function useAlamat() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  function ubah(nama, nilai) {
    const baru = new URLSearchParams(params);
    if (nama !== "halaman") baru.delete("halaman");
    if (nilai) baru.set(nama, nilai);
    else baru.delete(nama);
    router.replace(`${pathname}?${baru}`, { scroll: false });
  }
  return { router, pathname, params, ubah };
}
// Baris di atas tabel: pencarian, satu pilihan saringan (boleh kosong), dan Refresh.
export function AlatTabel({ placeholder, saringan }) {
  const { router, params, ubah } = useAlamat();
  const [memuat, mulai] = useTransition();
  const cariAlamat = params.get("cari") ?? "";
  const [cari, setCari] = useState(cariAlamat);
  const [alamatLama, setAlamatLama] = useState(cariAlamat);
  if (cariAlamat !== alamatLama) {
    setAlamatLama(cariAlamat);
    setCari(cariAlamat);
  }

  useEffect(() => {
    if (cari === cariAlamat) return;
    const t = setTimeout(() => ubah("cari", cari), 300);
    return () => clearTimeout(t);
  });

  return (
    <div className="mb-4 flex gap-2">
      <div className="relative max-w-sm flex-1">
        <Search
          className="absolute top-3 left-3 size-4 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          value={cari}
          onChange={(e) => setCari(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          className={`${kelasInput} pl-9`}
        />
      </div>
      {saringan && (
        <select
          value={params.get(saringan.nama) ?? ""}
          onChange={(e) => ubah(saringan.nama, e.target.value)}
          aria-label={saringan.label}
          className={`${kelasInput} ml-auto w-auto!`}
        >
          {saringan.pilihan.map(([nilai, label]) => (
            <option key={nilai} value={nilai}>
              {label}
            </option>
          ))}
        </select>
      )}
      <Button
        variant="outline"
        className={`h-auto px-3 max-md:hidden ${saringan ? "" : "ml-auto"}`}
        onClick={() => mulai(() => router.refresh())}
      >
        <RefreshCw className={memuat ? "animate-spin" : ""} /> Refresh
      </Button>
    </div>
  );
} 
// Kotak tabel. kolom berisi [judul, className]; children berisi baris <tr>. 
export function Tabel({ kolom, total, page, children }) {  
    const { router, pathname, ubah } = useAlamat();  if (total === 0) {    
        return (      
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-[#14191d] px-4 py-14 text-center">        
        <Search className="size-5 text-primary" aria-hidden="true" />        
        <p className="font-semibold">No results found</p>        
        <p className="text-sm text-muted-foreground">Try a different search term or reset your filters.</p>        
        <Button variant="outline" onClick={() => router.replace(pathname)}>          
            Reset filters        
        </Button>      
    </div>    
    );  
}
  const awal = (page - 1) * PER_HALAMAN + 1;  
  const akhir = Math.min(page * PER_HALAMAN, total);  
  return (    
  <div className="overflow-hidden rounded-2xl border border-border bg-[#14191d] text-sm">      
    <table className="w-full [&_td]:px-4 [&_td]:py-2.5 [&_th]:px-4 [&_th]:py-3 [&_tr]:border-b [&_tr]:border-border">        
        <thead className="bg-card text-left text-xs text-muted-foreground uppercase">          
            <tr>            
                {kolom.map(([judul, kelas = ""]) => (              
                    <th key={judul} className={`font-medium ${kelas}`}>                
                    {judul}              
                    </th>            
                    ))}          
                    </tr>        
                    </thead>        
                    <tbody>{children}</tbody>      
                    </table>      
                    <div className="flex items-center justify-between px-4 py-3 text-xs text-muted-foreground">        
                <span>{awal > total ? `No entries on page ${page}` : `Showing ${awal}–${akhir} of ${total}`}</span>        
                <div className="flex items-center gap-2">          
                    <Button variant="outline" size="icon" aria-label="Previous page" disabled={page <= 1} onClick={() => ubah("halaman", String(page - 1))}>            
                        <ChevronLeft />          
                    </Button>          
                    <span className="font-semibold text-primary">{page}</span>          
                    <Button variant="outline" size="icon" aria-label="Next page" disabled={akhir >= total} onClick={() => ubah("halaman", String(page + 1))}>            
                        <ChevronRight />          
                        </Button>      
                    </div>      
                </div>    
            </div>  
        );
    } 

    // Tampil selama tabel dimuat. 
export function MemuatTabel() {  
    return (    
    <div className="flex flex-col gap-3" role="status">      
    <p className="text-sm text-muted-foreground">Loading directory…</p>      
    {Array.from({ length: 5 }, (_, i) => (
 <div key={i} className="h-14 animate-pulse rounded-xl bg-card" />      
))}    
</div>  
); } 
// Label status kecil di dalam tabel. 
export function Lencana({ positif, children }) {  
    return (    
    <span      
    className={`rounded-full px-2.5 py-1 text-xs font-medium ${positif ? "bg-[#10261f] text-positif" : "bg-secondary text-primary"}`}    
    >
    {children}    
    </span>  
    ); 
}