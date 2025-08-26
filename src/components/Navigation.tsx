'use client'

import { Flex, Text, Button, TextField } from '@radix-ui/themes';
import { useSearchParams, useRouter } from 'next/navigation';
export type SearchParams = {
  [key: string]: string | string[] | null;
};

type option = {
  name: string;
  slug: string | null;
};

const filters: option[] = [
  { name: 'All', slug: null },
  { name: 'Completed', slug: 'completed' },
  { name: 'In progress', slug: 'in-progress' },
];

const sorings: option[] = [
  { name: 'High priority', slug: 'asc' },
  { name: 'Low priority', slug: 'desc' },
  { name: 'New first', slug: 'new' },
  { name: 'Old first', slug: 'old' },
];

export const Navigation = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get('query');
  const sortBy = searchParams.get('sortBy');
  const filterBy = searchParams.get('filterBy');

  function getSearchWith(
    currentParams: URLSearchParams,
    paramsToUpdate: SearchParams
  ): void {
    const newParams = new URLSearchParams(currentParams.toString());

    Object.entries(paramsToUpdate).forEach(([key, value]) => {
      if (value === null) {
        newParams.delete(key);
      } else if (Array.isArray(value)) {
        newParams.delete(key);

        value.forEach((part) => {
          newParams.append(key, part);
        });
      } else {
        newParams.set(key, value);
      }
    });

    router.push(`?${newParams.toString()}`);
  }

  const clearSearch = () => {
    const newParams = new URLSearchParams();
    router.push(`?${newParams.toString()}`);
  };

  return (
    <Flex m="2" direction="column" gap="3">
      <Text size="6">Filter tasks</Text>
      <Flex gap="3">
        {filters.map((filter) => (
          <Button
            key={filter.slug}
            color={filterBy === filter.slug ? 'orange' : 'blue'}
            className="!cursor-pointer"
            onClick={() =>
              getSearchWith(searchParams, { filterBy: filter.slug })
            }
          >
            {filter.name}
          </Button>
        ))}
      </Flex>
      <Text size="6">Sort tasks</Text>
      <Flex gap="3">
        {sorings.map((sort) => (
          <Button
            key={sort.slug}
            color={sortBy === sort.slug ? 'orange' : 'blue'}
            className="!cursor-pointer"
            onClick={() => getSearchWith(searchParams, { sortBy: sort.slug })}
          >
            {sort.name}
          </Button>
        ))}
      </Flex>
      <TextField.Root
        value={query || ''}
        onChange={(e) =>
          getSearchWith(searchParams, { query: e.target.value || '' })
        }
        placeholder="Search the tasks..."
      ></TextField.Root>
      <Button className="!cursor-pointer" onClick={clearSearch}>
        Reset all filters
      </Button>
    </Flex>
  );
};
