import { useQuery } from '@tanstack/react-query';
import { useParams } from '@tanstack/react-router';
import { fetchCharacter } from './api';
import type { Character } from './api';

export default function CharacterDetails() {
  const params = useParams({ from: '/character/$id' });
  const id = Number(params.id);
  const { data, isLoading, error } = useQuery<Character>({
    queryKey: ['character', id],
    queryFn: () => fetchCharacter(id),
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {(error as Error).message}</div>;
  if (!data) return <div>No character found.</div>;

  return (
    <div>
      <h2>{data.name}</h2>
      <img src={data.image} alt={data.name} width={200} />
      <ul>
        <li>Status: {data.status}</li>
        <li>Species: {data.species}</li>
        <li>Type: {data.type || 'N/A'}</li>
        <li>Gender: {data.gender}</li>
        <li>Origin: {data.origin.name}</li>
        <li>Location: {data.location.name}</li>
      </ul>
    </div>
  );
}
