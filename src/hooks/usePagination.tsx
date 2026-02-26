import { useState } from "react";

export default function usePagination() {
 const [page, setPage] = useState<number>(1);

    const goToNextPage = () => {
        setPage(page + 1);
    };

    const goToPreviousPage = () => {
        setPage(page - 1);
    };

    return { page, goToNextPage, goToPreviousPage, setPage };
}