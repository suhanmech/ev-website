// Google Sheets API service for fetching data
export class GoogleSheetsService {
  private static readonly SHEET_ID = import.meta.env.VITE_GOOGLE_SHEET_ID;
  private static readonly API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;
  private static readonly BASE_URL = 'https://sheets.googleapis.com/v4/spreadsheets';

  private static async fetchSheetData(sheetName: string): Promise<any[][]> {
    if (!this.SHEET_ID || !this.API_KEY) {
      console.error('Google Sheets credentials not configured');
      return [];
    }

    try {
      const url = `${this.BASE_URL}/${this.SHEET_ID}/values/${sheetName}?key=${this.API_KEY}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data.values || [];
    } catch (error) {
      console.error(`Error fetching ${sheetName} data:`, error);
      return [];
    }
  }

  private static parseRowToObject(headers: string[], row: string[]): any {
    const obj: any = {};
    headers.forEach((header, index) => {
      const value = row[index] || '';
      
      // Handle special field types
      if (header.includes('price') || header.includes('Price')) {
        obj[header] = value ? parseInt(value.replace(/[^\d]/g, '')) : 0;
      } else if (header.includes('inStock') || header.includes('featured')) {
        obj[header] = value.toLowerCase() === 'true' || value.toLowerCase() === 'yes';
      } else if (header.includes('images') || header.includes('specifications') || header.includes('tags') || header.includes('includes') || header.includes('vehicleTypes') || header.includes('highlights')) {
        obj[header] = value ? value.split('|').map(item => item.trim()).filter(item => item) : [];
      } else {
        obj[header] = value;
      }
    });
    return obj;
  }

  static async getProducts() {
    try {
      const data = await this.fetchSheetData('Products');
      if (data.length < 2) return [];
      
      const headers = data[0];
      const rows = data.slice(1);
      
      return rows.map(row => this.parseRowToObject(headers, row)).filter(product => product.id);
    } catch (error) {
      console.error('Error parsing products:', error);
      return [];
    }
  }

  static async getServices() {
    try {
      const data = await this.fetchSheetData('Services');
      if (data.length < 2) return [];
      
      const headers = data[0];
      const rows = data.slice(1);
      
      return rows.map(row => this.parseRowToObject(headers, row)).filter(service => service.id);
    } catch (error) {
      console.error('Error parsing services:', error);
      return [];
    }
  }

  static async getProjects() {
    try {
      const data = await this.fetchSheetData('Projects');
      if (data.length < 2) return [];
      
      const headers = data[0];
      const rows = data.slice(1);
      
      return rows.map(row => {
        const project = this.parseRowToObject(headers, row);
        // Parse specs object
        if (project.specs) {
          try {
            project.specs = JSON.parse(project.specs);
          } catch {
            project.specs = {
              battery: project.battery || '',
              motor: project.motor || '',
              range: project.range || '',
              topSpeed: project.topSpeed || ''
            };
          }
        }
        // Parse testimonial object
        if (project.testimonial) {
          try {
            project.testimonial = JSON.parse(project.testimonial);
          } catch {
            project.testimonial = {
              text: project.testimonialText || '',
              customer: project.testimonialCustomer || ''
            };
          }
        }
        return project;
      }).filter(project => project.id);
    } catch (error) {
      console.error('Error parsing projects:', error);
      return [];
    }
  }

  static async getAchievements() {
    try {
      const data = await this.fetchSheetData('Achievements');
      if (data.length < 2) return [];
      
      const headers = data[0];
      const rows = data.slice(1);
      
      return rows.map(row => this.parseRowToObject(headers, row)).filter(achievement => achievement.id);
    } catch (error) {
      console.error('Error parsing achievements:', error);
      return [];
    }
  }

  static async getEvents() {
    try {
      const data = await this.fetchSheetData('Events');
      if (data.length < 2) return [];
      
      const headers = data[0];
      const rows = data.slice(1);
      
      return rows.map(row => this.parseRowToObject(headers, row)).filter(event => event.id);
    } catch (error) {
      console.error('Error parsing events:', error);
      return [];
    }
  }

  static async getBannerSlides() {
    try {
      const data = await this.fetchSheetData('BannerSlides');
      if (data.length < 2) return [];
      
      const headers = data[0];
      const rows = data.slice(1);
      
      return rows.map(row => this.parseRowToObject(headers, row)).filter(slide => slide.id);
    } catch (error) {
      console.error('Error parsing banner slides:', error);
      return [];
    }
  }

  static async getBlogPosts() {
    try {
      const data = await this.fetchSheetData('BlogPosts');
      if (data.length < 2) return [];
      
      const headers = data[0];
      const rows = data.slice(1);
      
      return rows.map(row => this.parseRowToObject(headers, row)).filter(post => post.id);
    } catch (error) {
      console.error('Error parsing blog posts:', error);
      return [];
    }
  }

  static async getMediaGallery() {
    try {
      const data = await this.fetchSheetData('MediaGallery');
      if (data.length < 2) return [];
      
      const headers = data[0];
      const rows = data.slice(1);
      
      return rows.map(row => this.parseRowToObject(headers, row)).filter(item => item.id);
    } catch (error) {
      console.error('Error parsing media gallery:', error);
      return [];
    }
  }

  static async getCompanyVideos() {
    try {
      const data = await this.fetchSheetData('CompanyVideos');
      if (data.length < 2) return [];
      
      const headers = data[0];
      const rows = data.slice(1);
      
      return rows.map(row => this.parseRowToObject(headers, row)).filter(video => video.id);
    } catch (error) {
      console.error('Error parsing company videos:', error);
      return [];
    }
  }
}