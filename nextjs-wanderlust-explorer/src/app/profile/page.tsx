"use client";

import { useFavorites } from "../../context/FavoritesContext";

export default function ProfilePage() {
  const { favoritesCount } = useFavorites();

  return (
    <section className="mx-auto w-full max-w-3xl py-8">
      <h1 className="font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">My Profile</h1>

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="bg-slate-900 px-6 py-8 text-white">
          <p className="text-sm uppercase tracking-wide text-slate-300">User profile</p>
          <h2 className="font-heading mt-1 text-2xl font-semibold">Freilyn Rodriguez</h2>
          <p className="mt-2 text-slate-200">freilyn@example.com</p>
        </div>

        <div className="grid gap-4 p-6 sm:grid-cols-3">
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs uppercase tracking-wide text-slate-500">Name</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">Freilyn Rodriguez</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs uppercase tracking-wide text-slate-500">Email</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">freilyn@example.com</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs uppercase tracking-wide text-slate-500">Favorites saved</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{favoritesCount}</p>
          </div>
        </div>
      </div>
    </section>
  );
}