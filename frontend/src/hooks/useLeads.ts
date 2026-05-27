import {
  useEffect,
  useState,
} from "react";

import api from "../api/axios";

export const useLeads = (

  search: string,
  status: string,
  source: string,
  sort: string,
  page: number

) => {

  const [leads, setLeads] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [totalPages,
    setTotalPages] =
    useState(1);

  const fetchLeads = async () => {

    try {

      setLoading(true);

      const res = await api.get(

        `/leads?search=${search}&status=${status}&source=${source}&sort=${sort}&page=${page}`

      );

      setLeads(res.data.data);

      setTotalPages(
        res.data.pagination.totalPages
      );

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {

    fetchLeads();

  }, [
    search,
    status,
    source,
    sort,
    page,
  ]);

  return {

    leads,
    loading,
    totalPages,
    fetchLeads,

  };
};