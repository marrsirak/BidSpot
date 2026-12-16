import { Caption, Container, Heading, ProfileCard, Title } from "../../router";
import { topSellerList } from "../../utils/data";

export const TopSeller = () => {
  return (
    <>
      <section className="process py-12">
        <Container>
          <Heading title="Top Seller" subtitle={<span className="!text-black">{`Lorem ipsum dolor, sit amet consectetur adipisicing elit. Veniam laboriosam iusto pariatur alias error numquam blanditiis,`}</span>} />

          <div className="content grid grid-cols-1 md:grid-cols-5 gap-5 mt-8">
            {topSellerList.map((item, index) => (
              <div className="flex items-center justify-between border p-3 rounded-lg" key={index + 1}>
                <div className="flex items-center gap-3">
                  <ProfileCard className="w-16 h-16">
                    <img src={item.profile} alt="" className="w-full h-full rounded-full object-cover" />
                  </ProfileCard>
                  <div>
                    <Title level={5} className="font-normal text-xl">
                      {item.title}
                    </Title>
                    <Caption>
                      {new Intl.NumberFormat('en-US', { 
                        style: 'currency', 
                        currency: 'ETB', 
                        minimumFractionDigits: 0, 
                        maximumFractionDigits: 0 
                      }).format(item.amount)}
                    </Caption>
                  </div>
                </div>
                <Title level={2} className="opacity-10">
                  0{item.id}
                </Title>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
};
