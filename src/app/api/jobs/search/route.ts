import { analyzeJob } from '../../../../lib/job-radar';
import { demoJobs, fetchLiveJobs } from '../../../../lib/job-source';
import type { SearchProfile } from '../../../../lib/job-radar';

export async function POST(request: Request) {
  try {
    const profile = await request.json() as SearchProfile;
    if (!profile?.email || !profile.skills?.length) return Response.json({ error: 'Configure seu perfil antes de buscar vagas.' }, { status: 400 });
    let source = 'Remotive · API pública'; let sourceJobs;
    try { if (request.headers.get('x-job-source') === 'demo') throw new Error('test source'); sourceJobs = await fetchLiveJobs(); } catch { sourceJobs = demoJobs; source = 'Demo fallback · API indisponível'; }
    return Response.json({ jobs: sourceJobs.map((job) => analyzeJob(job, profile)), searchedAt: new Date().toISOString(), source });
  } catch { return Response.json({ error: 'Não foi possível consultar a fonte de vagas.' }, { status: 500 }); }
}
