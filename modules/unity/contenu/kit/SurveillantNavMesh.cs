using UnityEngine;
using UnityEngine.AI;

// PISTE 3D : un surveillant fait sa ronde, et te suit s'il te voit de près.
// Installe le paquet AI Navigation, pose un composant NavMesh Surface sur le sol et clique sur Bake.
// Sur le surveillant : Nav Mesh Agent.
public class SurveillantNavMesh : MonoBehaviour
{
    [SerializeField] private Transform joueur;
    [SerializeField] private Transform[] points;
    [SerializeField] private float distanceVue = 6f;

    private NavMeshAgent agent;
    private int numero = 0;

    void Awake()
    {
        agent = GetComponent<NavMeshAgent>();
    }

    void Update()
    {
        if (Vector3.Distance(transform.position, joueur.position) < distanceVue)
        {
            agent.SetDestination(joueur.position);
            return;
        }

        if (points.Length == 0) return;
        if (!agent.pathPending && agent.remainingDistance < 0.5f)
        {
            numero = (numero + 1) % points.Length;
        }
        agent.SetDestination(points[numero].position);
    }
}
