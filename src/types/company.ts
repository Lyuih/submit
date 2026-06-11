export interface Company {
  id: string
  name: string
  industry?: string
  size?: string
  location?: string
  logo?: string
  notes?: string
  created_at: string
  updated_at: string
}

export type CompanyFormData = Omit<Company, 'id' | 'created_at' | 'updated_at'>
