import { projectSchema } from './project'
import { postSchema } from './post'
import { categorySchema } from './category'
import { serviceSchema } from './service'
import { teamMemberSchema } from './teamMember'
import { siteSettingsSchema } from './siteSettings'

export const schemaTypes = [
  projectSchema,
  postSchema,
  categorySchema,
  serviceSchema,
  teamMemberSchema,
  siteSettingsSchema,
]
