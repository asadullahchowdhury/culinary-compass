import { renderHook, act } from "@testing-library/react";
import { useFavorites } from "@/hooks/useFavorites";

const STORAGE_KEY = "culinary-compass-favorites";

describe("useFavorites", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("returns empty favorites initially", () => {
    const { result } = renderHook(() => useFavorites());
    expect(result.current.favorites).toEqual([]);
    expect(result.current.isFavorite("1")).toBe(false);
  });

  it("toggles favorite and persists to localStorage", () => {
    const { result } = renderHook(() => useFavorites());

    act(() => {
      result.current.toggleFavorite("1");
    });

    expect(result.current.favorites).toContain("1");
    expect(result.current.isFavorite("1")).toBe(true);
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]")).toContain("1");

    act(() => {
      result.current.toggleFavorite("1");
    });

    expect(result.current.favorites).not.toContain("1");
    expect(result.current.isFavorite("1")).toBe(false);
  });

  it("handles multiple favorites", () => {
    const { result } = renderHook(() => useFavorites());

    act(() => {
      result.current.toggleFavorite("1");
      result.current.toggleFavorite("2");
    });

    expect(result.current.favorites).toHaveLength(2);
    expect(result.current.isFavorite("1")).toBe(true);
    expect(result.current.isFavorite("2")).toBe(true);
  });
});
