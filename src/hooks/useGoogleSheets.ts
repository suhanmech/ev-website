import { useState, useEffect } from 'react';
import { GoogleSheetsService } from '../services/googleSheets';

export function useGoogleSheets<T>(dataType: string) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        let result: T[] = [];
        
        switch (dataType) {
          case 'products':
            result = await GoogleSheetsService.getProducts();
            break;
          case 'services':
            result = await GoogleSheetsService.getServices();
            break;
          case 'projects':
            result = await GoogleSheetsService.getProjects();
            break;
          case 'achievements':
            result = await GoogleSheetsService.getAchievements();
            break;
          case 'events':
            result = await GoogleSheetsService.getEvents();
            break;
          case 'bannerSlides':
            result = await GoogleSheetsService.getBannerSlides();
            break;
          case 'blogPosts':
            result = await GoogleSheetsService.getBlogPosts();
            break;
          case 'mediaGallery':
            result = await GoogleSheetsService.getMediaGallery();
            break;
          case 'companyVideos':
            result = await GoogleSheetsService.getCompanyVideos();
            break;
          default:
            throw new Error(`Unknown data type: ${dataType}`);
        }
        
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        console.error(`Error fetching ${dataType}:`, err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [dataType]);

  const refetch = () => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        let result: T[] = [];
        
        switch (dataType) {
          case 'products':
            result = await GoogleSheetsService.getProducts();
            break;
          case 'services':
            result = await GoogleSheetsService.getServices();
            break;
          case 'projects':
            result = await GoogleSheetsService.getProjects();
            break;
          case 'achievements':
            result = await GoogleSheetsService.getAchievements();
            break;
          case 'events':
            result = await GoogleSheetsService.getEvents();
            break;
          case 'bannerSlides':
            result = await GoogleSheetsService.getBannerSlides();
            break;
          case 'blogPosts':
            result = await GoogleSheetsService.getBlogPosts();
            break;
          case 'mediaGallery':
            result = await GoogleSheetsService.getMediaGallery();
            break;
          case 'companyVideos':
            result = await GoogleSheetsService.getCompanyVideos();
            break;
        }
        
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  };

  return { data, loading, error, refetch };
}