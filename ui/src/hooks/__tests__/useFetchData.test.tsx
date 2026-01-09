// Tests para el hook useFetchData
// Archivo a testear: ui/src/hooks/useFetchData.ts
// Archivo de tests: ui/src/hooks/__tests__/useFetchData.test.tsx

// Tests para el hook useFetchData
// Archivo a testear: ui/src/hooks/useFetchData.ts
// Archivo de tests: ui/src/hooks/__tests__/useFetchData.test.tsx
import { renderHook, act } from '@testing-library/react';
import useFetchData from '../useFetchData';

describe('useFetchData', () => {
  // Estado inicial:
  // - data es null
  // - isLoading es true en el primer render
  // - error es null
  it('estado inicial: isLoading true, data null, error null', () => {
    const { result } = renderHook(() => useFetchData(() => Promise.resolve('data')));
    expect(result.current.data).toBeNull();
    expect(result.current.isLoading).toBe(true);
    expect(result.current.error).toBeNull();
  });

  // Fetch exitoso:
  // - Mockear una función que retorna datos
  // - Verificar que isLoading cambia a false
  // - Verificar que data contiene los datos retornados
  // - Verificar que error es null
  it('fetch exitoso', async () => {
    const fetchFn = jest.fn().mockResolvedValue('fetched');
    const { result, rerender } = renderHook(() => useFetchData(fetchFn));
    await act(async () => {
      rerender();
    });
    expect(result.current.isLoading).toBe(false);
    expect(result.current.data).toBe('fetched');
    expect(result.current.error).toBeNull();
  });

  // Fetch con error:
  // - Mockear una función que lanza error
  // - Verificar que isLoading cambia a false
  // - Verificar que error contiene el mensaje de error
  // - Verificar que data se mantiene en null
  it('fetch con error', async () => {
    const fetchFn = jest.fn().mockRejectedValue(new Error('fail'));
    const { result, rerender } = renderHook(() => useFetchData(fetchFn));
    await act(async () => {
      rerender();
    });
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBeInstanceOf(Error);
    expect(result.current.data).toBeNull();
  });

  // Refetch:
  // - Hacer fetch inicial
  // - Llamar a reload()
  // - Verificar que vuelve a hacer fetch
  it('reload', async () => {
    let callCount = 0;
    const fetchFn = jest.fn().mockImplementation(() => {
      callCount++;
      return Promise.resolve('data' + callCount);
    });
    const { result } = renderHook(() => useFetchData(fetchFn));
    await act(async () => {});
    expect(result.current.data).toBe('data1');
    act(() => {
      result.current.reload();
    });
    await act(async () => {});
    expect(result.current.data).toBe('data2');
  });
});
