const detectDatasource = (domainBase) => {
  if (domainBase == null) {
    return 'codigo_mestre'
  }

  const datasource = window?.location?.hostname?.replace(domainBase, '')

  if (datasource != null && datasource !== '') {
    return datasource
  }

  console.warn('Unknow datasource')
  
  return 'unknown'
}

const getDatasource = () => {
  const META_DATASOURCE_IDENTIFIER = 'meta[name="config_datasource"]'
  const { content } = document.querySelector<HTMLMetaElement>(
    META_DATASOURCE_IDENTIFIER
  )
  const datasource =
    Boolean(content) && content !== '@unknown-datasource'
      ? content
      : import.meta.env.VITE_DATASOURCE

  return datasource ?? detectDatasource(import.meta.env.VITE_APP_DOMAIN)
}

export { getDatasource }