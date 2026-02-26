import {useState} from 'react';

export default function useFilters<T extends Record<string, string>>({initialFilters}: {initialFilters: T}) {
    const [filterSelected, setFilterSelected] = useState<T>(initialFilters);

    return { filterSelected, setFilterSelected };
}